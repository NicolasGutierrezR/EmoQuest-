const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Firebase (paquete "firebase", SDK modular web) usa "package exports" en su
// package.json de una forma que choca con la resolución de Metro y produce el
// error "Component auth has not been registered yet" en Android/iOS. Desactivar
// la resolución de exports es el workaround recomendado por la comunidad de
// Expo + Firebase mientras ese bug no se resuelva en Metro.
config.resolver.unstable_enablePackageExports = false;

module.exports = withNativeWind(config, { input: './global.css' });
