# Cal Poly Geospatial Systems Research Laboratory Website

## Editing the Website
1. Clone this repository, or `git pull` to update local files.
1. Make the desired edits.
    Text content is stored in Markdown files (.md) and images are stored in assets/images/.
    Any additional images should be compressed to be smaller than 1 MB, ideally using `webp` format - see [section below](#compressing-images) for details.
    Web components are stored in _sass/ (css) and _includes/ (html).
    Any new scss files must be imported in assets/css/style.css.
    > **Do not upload large images** because they significantly increase the repository size and make the website take longer to load.
1. Test the changes and make additional edits as needed before publishing.
    See [section below](#setting-up-a-test-environment) for setup instructions.
    If you have already set up the environment, run `bundle exec jekyll serve` from the root of this repository and open the indicated URL in a web browser to show a live preview.
    Reload the website after changing the code to update the preview.
    Press Ctrl + C to stop the preview.
1. `git add` the edited files and `git commit` your changes.
1. `git push` your changes and check that the page deploys successfully by looking at the [deployments page for this repository](https://github.com/Cal-Poly-Geospatial-Systems-Lab/Cal-Poly-Geospatial-Systems-Lab.github.io/deployments).
    The page may take a few minutes to update.

### Compressing Images
1. Download ImageMagick from https://imagemagick.org/download/ and run the installer, making sure to add magick to your path.
1. Check the installation by opening a new PowerShell terminal and running `magick -version`.
1. Navigate (`cd`) to the directory containing the image you want to compress.
1. Determine an appropriate output resolution no larger than 2000x2000 pixels.
1. Run `magick "original_image.JPG" -auto-orient -resize 50% -quality 85 -strip "compressed_image.webp"`.
    * `magick` is the name of the command
    * `"original_image.JPG"` is the filename of the image to be compressed.
        Replace with your image filename.
    * `-auto-orient` resets orientation before stripping so that the image is not rotated after stripping metadata.
    * `-resize 50%` makes the image half the original width and height.
        Adjust according to the original image dimensions.
    * `-quality 85` sets the level of compression.
        85 is an arbitrary starting point and can be adjusted if desired.
    * `-strip` removes extra metadata to further decrease file size.
    * `"compressed_image.webp"` is the output filename.
        Set as desired.
1. Check that the compressed image looks good and the filesize is adequately small (< 1 MB).
> **Make sure that you do not add, commit, or push original images to the repository.**
    Original images will significantly increase the repository size and make the website take longer to load.

### Setting Up a Test Environment
The following are intended for 64-bit Windows devices (Windows x64/x86-64).
1. Visit https://pages.github.com/versions.json and note the current version of Ruby (Ctrl + f to search).
1. Install the corresponding x64 Ruby+Devkit version from https://rubyinstaller.org/downloads/archives/.
    Make sure to add Ruby executables to your PATH and install the MSYS2 development toolchain.
    Accept the `ridk install` defaults ("MSYS2 base installation" and "MSYS2 and MINGW development toolchain").
    * Once installation is complete, open a new PowerShell terminal window and check with `ruby -v`, `gem -v` and `bundler -v`.
1. Install dependencies:
    1. Run `ridk exec pacman -S mingw-w64-ucrt-x86_64-openssl` to install OpenSSL.
        If you get a "Permission denied" error, run the command from an administrator terminal.
        There may be some errors if the installed version of MSYS2 is old.
        > If it fails to install, run `ridk exec pacman -Syu` until there are no more updates and try again.
    1. Run `$env:CONFIGURE_ARGS = "--with-cflags=-std=gnu17"` to avoid build issues with newer compiler versions.
    1. Run `bundle install` from the root directory of this repository.

## Additional Resources
* [GitHub Pages documentation](https://docs.github.com/en/pages)
* [Jekyll website](https://jekyllrb.com/)
* [Ruby website](https://www.ruby-lang.org/en/)