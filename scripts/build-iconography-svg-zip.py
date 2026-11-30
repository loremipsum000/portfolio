"""Build the SVG download from the same npm package used by the catalog."""

import argparse
from pathlib import Path, PurePosixPath
from tarfile import open as open_tar
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def build_zip(package: Path, destination: Path) -> None:
    prefix = "package/dist/svg/"
    with open_tar(package, "r:gz") as source:
        files = {
            member.name.removeprefix(prefix): source.extractfile(member).read()
            for member in source.getmembers()
            if member.isfile() and member.name.startswith(prefix) and member.name.endswith(".svg")
        }
        if not files or any(".." in PurePosixPath(name).parts or name.startswith("/") for name in files):
            raise ValueError("The npm package must contain SVGs with safe relative paths.")

        notice = source.extractfile("package/LICENSE.md").read().decode("utf-8")
        artwork_notice = notice.split("## Package code", 1)[0].replace(
            "dist/iconography.provenance.json", "iconography.provenance.json"
        ).strip()
        files["README.md"] = (
            "# Iconography SVGs\n\n"
            "Browse the icons by section, category, and type. Files ending in `.dark.svg` "
            "provide the alternate dark-theme artwork where applicable. Monochrome icons "
            "that use `currentColor` inherit the surrounding color when inlined in HTML.\n\n"
            + artwork_notice.removeprefix("# License and sources\n\n")
            + "\n"
        ).encode("utf-8")
        files["iconography.provenance.json"] = source.extractfile(
            "package/dist/iconography.provenance.json"
        ).read()

    with ZipFile(destination, "w") as archive:
        for name, contents in sorted(files.items()):
            entry = ZipInfo(f"iconography/{name}")
            entry.compress_type = ZIP_DEFLATED
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, contents)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("package", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    build_zip(args.package, args.destination)
