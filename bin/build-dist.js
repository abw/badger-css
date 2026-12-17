#!/usr/bin/env node
// Assemble the files which are published in the dist directory
import { cpSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const path = name => fileURLToPath(new URL(`../${name}`, import.meta.url))

rmSync(path('dist'), { recursive: true, force: true })
cpSync(path('styles'), path('dist/styles'), { recursive: true })
cpSync(path('config'), path('dist/config'), { recursive: true })
