/* Human Studio Community · © 2026 Bui Cong Nguyen · SolluxLabs.com
 * SPDX-License-Identifier: MPL-2.0 */
// The parts of a body, besides the feet, on which somebody can lie, kneel, crawl or stand on the head: a joint, the ball of
// flesh around it, and how far the middle of the ball is from the joint, up and ahead, while the person stands. All in hip
// heights, measured on the grown-ups of the Studio. own/ground.js finds the floor of a file with them, and recorded.js
// puts our people on the floor with the same ones.
export const CONTACTS=[['Head',.1,.1,.03],['Spine2',.11,0,.06],['Hips',.13,0,0],...['Left','Right'].flatMap(s=>[[s+'Arm',.08,0,0],[s+'ForeArm',.055,0,0],[s+'Hand',.05,0,0],[s+'Leg',.07,0,0]])];
/** How high the ankle and the ball of the foot are while somebody stands. */
export const STANDING={Foot:.088,ToeBase:.04};
