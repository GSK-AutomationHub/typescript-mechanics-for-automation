
/* Type Inference:
 - TypeScript automatically guesses/infers the type based on the assigned value 
 if you don’t annotate it.
 - This helps catch errors during development and improves code readability.
*/

let message = "Hello"; // TypeScript infers `message` as `string` 
let count = 42; // TypeScript infers `count` as `number` 
// // message = 123; Error (TypeScript knows `message` must stay a string)


/* Type Annotation vs Type Inference: Key Differences:

• Type Annotation: You manually define the type.
• Type Inference: TypeScript intelligently figures it out.

*/