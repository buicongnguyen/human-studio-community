/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// What can go wrong with a file of a visitor, in plain sentences. {0} is a number. languages.js has them in all languages.
export const sentences={
 empty:'This file is empty.',
 size:'This file is too large. The limit on this device is {0} MB.',
 type:'This is not a movement file the page can read. Use BVH, GLB, glTF, VRMA or FBX.',
 damaged:'This file is damaged or not complete.',
 alone:'This file needs other files next to it. Save it as one GLB file.',
 packed:'The movement in this file is compressed in a way the page cannot read. Save it without compression.',
 still:'There is no movement of a skeleton in this file.',
 bones:'The page finds no person in this file: two arms, two legs and a head.',
 joints:'This file has more joints than the page can read.',
 numbers:'This file has numbers that are not valid.',
 stand:'The page cannot tell how this skeleton stands. Save the file with a T-pose or an A-pose as its rest pose.',
 gone:'This movement is no longer stored on this device. Choose its file again.',
 slow:'Reading this file took too long. Try a shorter one.',
 memory:'There was not enough memory to read this file. Try a smaller one.',
 offline:'A part of the page for this kind of file could not load. Check your connection and try again.'
};
/** An error with one of these sentences. */
export const trouble=code=>Object.assign(Error(code),{code});
/** Whether an error has one. Other programs give their errors codes of their own. */
export const known=e=>Object.hasOwn(sentences,e?.code??'');
