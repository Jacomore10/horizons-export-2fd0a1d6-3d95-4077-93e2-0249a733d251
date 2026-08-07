#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ftp = require('basic-ftp');

const {
  HOSTINGER_HOST,
  HOSTINGER_PORT = '21',
  HOSTINGER_USER,
  HOSTINGER_PASSWORD,
  HOSTINGER_REMOTE_PATH = '/',
  LOCAL_BUILD_DIR = 'apps/web/dist',
  PRE_BUILD_CMD = 'npm run build --prefix apps/web'
} = process.env;

function fail(msg) {
  console.error('ERROR:', msg);
  process.exit(1);
}

if (!HOSTINGER_HOST || !HOSTINGER_USER || !HOSTINGER_PASSWORD) {
  fail('Missing HOSTINGER_HOST, HOSTINGER_USER or HOSTINGER_PASSWORD environment variables.');
}

if (!fs.existsSync(LOCAL_BUILD_DIR)) {
  console.log('Local build dir not found — running build:', PRE_BUILD_CMD);
  try {
    execSync(PRE_BUILD_CMD, { stdio: 'inherit' });
  } catch (err) {
    fail('Build failed. See output above.');
  }
  if (!fs.existsSync(LOCAL_BUILD_DIR)) {
    fail(`${LOCAL_BUILD_DIR} still does not exist after build.`);
  }
}

async function uploadFolder(client, localDir, remoteDir) {
  await client.ensureDir(remoteDir);
  const entries = await fs.promises.readdir(localDir, { withFileTypes: true });
  for (const entry of entries) {
    const localPath = path.join(localDir, entry.name);
    const remotePath = path.posix.join(remoteDir, entry.name);
    if (entry.isDirectory()) {
      await uploadFolder(client, localPath, remotePath);
    } else if (entry.isFile()) {
      await client.uploadFrom(localPath, remotePath);
      console.log('Uploaded', localPath, '->', remotePath);
    }
  }
}

(async () => {
  const client = new ftp.Client(0);
  client.ftp.verbose = false;
  try {
    console.log('Connecting to', HOSTINGER_HOST + ':' + HOSTINGER_PORT);
    await client.access({
      host: HOSTINGER_HOST,
      port: parseInt(HOSTINGER_PORT, 10),
      user: HOSTINGER_USER,
      password: HOSTINGER_PASSWORD,
      secure: false
    });

    const remoteRoot = HOSTINGER_REMOTE_PATH || '/';
    console.log('Uploading', LOCAL_BUILD_DIR, 'to', remoteRoot);
    await uploadFolder(client, LOCAL_BUILD_DIR, remoteRoot);
    console.log('Upload completed.');
  } catch (err) {
    console.error('Upload failed:', err.message || err);
    process.exitCode = 2;
  } finally {
    client.close();
  }
})();
