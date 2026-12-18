//Modules
/*Modules are code blocks that can export and/or import functions and values.



A JavaScript module is usually a file, but it can also be an HTML script.

A module file is a .js file using import / export.

A module script is an HTML script using import / export.


Modules use export and import to interchange functionalities between modules.

An HTML script using type="module" is treated as a module
*/
export function add(a, b) {
  return a + b;
}

import { add } from './math.js';
let result = add(2, 3);

/**
 <script type="module">

// Import the add function
import { add } from './math.js';

let result = add(2, 3);

</script>


Modules only work with the HTTP(s) protocol.

A web-page opened via the file:// protocol cannot use import / export.
*/

/** NOTE --->
 * Modules Can Export
Variables
Functions
Objects
Classes

Modules operate in strict mode by default.

Module File "message.js"
const message = () => {
  const name = "Jesse";
  const age = 40;
  return name + ' is ' + age + ' years old.';
};

export default message;
Module Script:
<script type="module">
import message from "./message.js";
</script>
 */

