'use strict';

/**
 *  1) Styles at the top of file.
 *  !!! Do not delete, this is for webpack building. !!! All scss files must be included in /assets/src/scss/main.scss
 */
import '../scss/main.scss';

/**
 * 2) Import External (3d-part) JS/jQuery Libs, Extensions like: bootstrap, datepicker, fadeSlider, ect.
 * !!! Import Only required components of Bootstrap (NOT whole library).
 */
import 'slick-carousel/slick/slick.min.js';

/**
 *  3) Your custom modules and call function here
 */
// Test examples, to show usage approach. Can be deleted
import {testJqueryFunc1, testJqueryFunc2} from "./modules/test-import-jquery-func";
import {ajaxStartExample} from "./modules/ajax-start-example";
// End test examples. Can be deleted

import {slickSliders} from "./modules/slick-slider";

jQuery(document).on("ready", () => {
  /**
   * To use $ symbol inside your function you should pass jQuery variable as param of function
   */
  // Test examples, to show usage approach. Can be deleted
  testJqueryFunc1(jQuery, 'TEXT: ');
  testJqueryFunc2(jQuery);
  ajaxStartExample(jQuery); // AJAX test example
  // End test examples. Can be deleted

  slickSliders();
});
