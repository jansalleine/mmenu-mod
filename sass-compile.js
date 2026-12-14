const   fs          = require('fs');
const   path        = require('path');
const   sass        = require('sass');

const   outputDirCss    = './dist',
        scssMainfile    = './src/scss/mmenu-mod.scss',
        sassOptions     = {
                            silenceDeprecations: [
                                'import'
                                //~ 'global-builtin',
                                //~ 'color-functions',
                                //~ 'if-function'
                            ],
                            sourceMap: true,
                            sourceMapIncludeSources: true,
                            style: 'compressed',
                        },
        sourceMapLine   = '/*# sourceMappingURL=mmenu-mod.css.map */';

function compileAndWriteScss()
{
    console.log('generating styles.css:');

    let result = sass.compile(scssMainfile, sassOptions);

    filePutContents(
        outputDirCss + '/mmenu-mod.min.css',
        result.css + '\n' + sourceMapLine
    );

    filePutContents(
        outputDirCss + '/mmenu-mod.css.map',
        JSON.stringify(result.sourceMap)
    );
}

function filePutContents(filename, contents)
{
    let filenameShort = path.basename(filename);

    fs.writeFile(
        filename,
        contents,
        'utf8',
        (error) => {
            if (error)
            {
                console.error(
                    `An error occurred while writing ${filenameShort} :`,
                    error
                );
                return;
            }
            console.log(`\x1b[32mwrote ${filenameShort}.\x1b[0m`);
        }
    );
}

compileAndWriteScss();
