const fs = require('fs');
const path = require('path');

// MIME type mapping
const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'font/otf'
};

module.exports = async function (context, req) {
    try {
        // Get the requested path
        let requestPath = req.params.path || '';

        // Default to index.html for root path
        if (!requestPath || requestPath === '') {
            requestPath = 'index.html';
        }

        // Security: prevent directory traversal
        if (requestPath.includes('..')) {
            context.res = {
                status: 403,
                body: 'Forbidden'
            };
            return;
        }

        // Construct the file path
        const publicDir = path.join(__dirname, '..', 'public');
        const filePath = path.join(publicDir, requestPath);

        // Check if file exists
        if (!fs.existsSync(filePath)) {
            // If no extension, try adding .html
            const htmlPath = filePath + '.html';
            if (fs.existsSync(htmlPath)) {
                const content = fs.readFileSync(htmlPath);
                context.res = {
                    status: 200,
                    headers: {
                        'Content-Type': 'text/html',
                        'Cache-Control': 'public, max-age=300'
                    },
                    body: content
                };
                return;
            }

            // Return 404 if file not found
            context.res = {
                status: 404,
                headers: {
                    'Content-Type': 'text/html'
                },
                body: `<!DOCTYPE html>
<html>
<head>
    <title>404 - Page Not Found</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .container {
            text-align: center;
        }
        h1 {
            font-size: 6rem;
            margin: 0;
        }
        p {
            font-size: 1.5rem;
        }
        a {
            color: white;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>404</h1>
        <p>Page Not Found</p>
        <a href="/">Go back home</a>
    </div>
</body>
</html>`
            };
            return;
        }

        // Check if it's a directory
        const stats = fs.statSync(filePath);
        if (stats.isDirectory()) {
            // Try to serve index.html from the directory
            const indexPath = path.join(filePath, 'index.html');
            if (fs.existsSync(indexPath)) {
                const content = fs.readFileSync(indexPath);
                context.res = {
                    status: 200,
                    headers: {
                        'Content-Type': 'text/html',
                        'Cache-Control': 'public, max-age=300'
                    },
                    body: content
                };
                return;
            }

            context.res = {
                status: 403,
                body: 'Directory listing not allowed'
            };
            return;
        }

        // Read the file
        const content = fs.readFileSync(filePath);

        // Determine content type
        const ext = path.extname(filePath).toLowerCase();
        const contentType = mimeTypes[ext] || 'application/octet-stream';

        // Set cache control based on file type
        let cacheControl = 'public, max-age=300'; // 5 minutes default
        if (['.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2', '.ttf'].includes(ext)) {
            cacheControl = 'public, max-age=31536000'; // 1 year for static assets
        }

        context.res = {
            status: 200,
            headers: {
                'Content-Type': contentType,
                'Cache-Control': cacheControl
            },
            body: content,
            isRaw: true
        };

    } catch (error) {
        context.log.error('Error serving file:', error);
        context.res = {
            status: 500,
            headers: {
                'Content-Type': 'text/html'
            },
            body: `<!DOCTYPE html>
<html>
<head>
    <title>500 - Internal Server Error</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .container {
            text-align: center;
        }
        h1 {
            font-size: 4rem;
            margin: 0;
        }
        p {
            font-size: 1.5rem;
        }
        a {
            color: white;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>500</h1>
        <p>Internal Server Error</p>
        <a href="/">Go back home</a>
    </div>
</body>
</html>`
        };
    }
};
