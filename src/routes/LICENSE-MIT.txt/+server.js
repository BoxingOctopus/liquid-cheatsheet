// Serves the repo's LICENSE-MIT file, so the footer can link to it without needing GitHub access.
import { text } from '@sveltejs/kit';
import license from '../../../LICENSE-MIT?raw';

export const prerender = true;

export const GET = () => text(license);
