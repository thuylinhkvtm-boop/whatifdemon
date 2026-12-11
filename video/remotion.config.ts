/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// WebGL on the NVIDIA GPU through ANGLE/Direct3D11 (checked with the
// GpuProbe still; "angle-egl" falls back to Microsoft's software driver).
Config.setChromiumOpenGlRenderer("angle");
