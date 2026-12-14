/*!
 * Mmenu Mod by Jan Wassermann
 *
 * Fork of Mmenu Light (c) Fred Heusschen [www.frebsite.nl]
 *
 * License: CC-BY-4.0
 * http://creativecommons.org/licenses/by/4.0/
 */

declare global {
    interface Window {
        MmenuLight: any;
    }
}

//  The module
import MmenuLight from './core/index';

//  Export module
export default MmenuLight;

//  Global namespace
window.MmenuLight = MmenuLight;
