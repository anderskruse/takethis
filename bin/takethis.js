#!/usr/bin/env node
import { start } from '../src/server.ts';

if (process.argv.length > 2) console.error('takethis has one command: `takethis` opens the web app. Agents use the takethis skill for everything else.');
else await start();
