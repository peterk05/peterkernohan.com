// Real rigid-body physics: a four-wheel rover with suspension, and things to knock over.
import * as CANNON from 'cannon-es';
import { LOOK } from './theme.js';
export { CANNON };
export const START = { x: -30, z: 87.5, yaw: Math.PI };
export function makePhysics() {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, LOOK.gravity, 0) }); world.broadphase = new CANNON.SAPBroadphase(world); world.allowSleep = true; world.solver.iterations = 12; world.defaultContactMaterial.friction = .35; world.defaultContactMaterial.restitution = .12;
  // Wheels only feel the ground and buildings; loose things are pushed by the body
  world.rayTest = (a, b, r) => world.raycastClosest(a, b, { collisionFilterMask: 1, skipBackfaces: true }, r);
  const ground = new CANNON.Body({ mass: 0, shape: new CANNON.Box(new CANNON.Vec3(200, 5, 200)) }); ground.position.y = -5; world.addBody(ground);
  const chassis = new CANNON.Body({ mass: 160, angularDamping: .45, linearDamping: .04, allowSleep: false });
  chassis.addShape(new CANNON.Box(new CANNON.Vec3(.78, .34, 1.25)), new CANNON.Vec3(0, .16, 0)); chassis.addShape(new CANNON.Box(new CANNON.Vec3(.5, .3, .5)), new CANNON.Vec3(0, .75, -.2));
  // Loose things are pushed by a twin of the rover that they can't push back, so it never climbs or snags on them
  chassis.collisionFilterMask = 1 | 8;
  const twin = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, collisionFilterGroup: 4, collisionFilterMask: 2 });
  twin.addShape(new CANNON.Box(new CANNON.Vec3(1, .55, 1.42)), new CANNON.Vec3(0, .1, 0)); twin.addShape(new CANNON.Box(new CANNON.Vec3(.4, .5, .5)), new CANNON.Vec3(0, 1, -.3)); world.addBody(twin);
  const follow = () => { twin.position.copy(chassis.position); twin.quaternion.copy(chassis.quaternion); twin.velocity.copy(chassis.velocity); twin.angularVelocity.copy(chassis.angularVelocity); twin.aabbNeedsUpdate = true; };
  world.addEventListener('preStep', follow);
  twin.addEventListener('collide', e => { const v = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (v > 3) { const k = 1 - Math.min(.14, e.body.mass * .009); chassis.velocity.x *= k; chassis.velocity.z *= k; } });
  const v = new CANNON.RaycastVehicle({ chassisBody: chassis, indexRightAxis: 0, indexUpAxis: 1, indexForwardAxis: 2 });
  for (const [x, z] of [[-.88, .82], [.88, .82], [-.88, -.82], [.88, -.82]]) v.addWheel({ radius: .46, directionLocal: new CANNON.Vec3(0, -1, 0), axleLocal: new CANNON.Vec3(-1, 0, 0), chassisConnectionPointLocal: new CANNON.Vec3(x, .1, z), suspensionRestLength: .34, suspensionStiffness: 42, dampingRelaxation: 2.8, dampingCompression: 4.4, maxSuspensionForce: 1e5, maxSuspensionTravel: .28, frictionSlip: LOOK.slip, rollInfluence: .04, useCustomSlidingRotationalSpeed: true, customSlidingRotationalSpeed: -30 });
  v.addToWorld(world);
  let steer = 0;
  const fwd = new CANNON.Vec3(), up = new CANNON.Vec3();
  const api = {
    world, chassis, twin, vehicle: v, steer: 0, speed: 0,
    place(x, z, yaw, y = .9) { chassis.position.set(x, y, z); chassis.velocity.setZero(); chassis.angularVelocity.setZero(); chassis.quaternion.setFromEuler(0, yaw, 0); steer = 0; },
    // thr, turn in -1..1
    drive(thr, turn, boost, brake, dt) {
      chassis.vectorToWorldFrame(new CANNON.Vec3(0, 0, 1), fwd); chassis.vectorToWorldFrame(new CANNON.Vec3(0, 1, 0), up);
      const s = api.speed = chassis.velocity.dot(fwd), max = boost ? 32 : 21, lim = .56 / (1 + Math.abs(s) * .045);
      steer += (turn * lim - steer) * Math.min(1, dt * 9); api.steer = steer; v.setSteeringValue(steer, 0); v.setSteeringValue(steer, 1);
      let f = thr * (boost ? 1150 : 760) * Math.max(0, 1 - Math.abs(s) / (thr * s < 0 ? 1e9 : thr < 0 ? 10 : max)); const rev = thr && thr * s < -1; for (let i = 0; i < 4; i++) { v.applyEngineForce(-f * (rev ? 1.5 : 1), i); v.setBrake(brake ? (i > 1 ? 26 : 6) : !thr ? 3.2 : 0, i); v.wheelInfos[i].frictionSlip = brake && i > 1 ? LOOK.slip * .46 : LOOK.slip; }
      api.up = up.y;
    },
    solid(pos, quat, s, thin) { const b = new CANNON.Body({ mass: 0, collisionFilterGroup: thin ? 8 : 1, shape: new CANNON.Box(new CANNON.Vec3(s[0] / 2, s[1] / 2, s[2] / 2)) }); b.position.copy(pos); b.quaternion.copy(quat); b.updateAABB(); world.addBody(b); return b; },
    prop(shape, mass, x, y, z, yaw = 0) { const b = new CANNON.Body({ mass, shape, collisionFilterGroup: 2, linearDamping: .12, angularDamping: .2, sleepSpeedLimit: .35, sleepTimeLimit: .4 }); b.position.set(x, y, z); b.quaternion.setFromEuler(0, yaw, 0); b.home = { p: b.position.clone(), q: b.quaternion.clone() }; world.addBody(b); b.updateAABB(); b.sleep(); return b; },
    // Distance from a to the first wall on the way to b, or -1
    clear(a, b) { const r = new CANNON.RaycastResult(); world.raycastClosest(new CANNON.Vec3(a.x, a.y, a.z), new CANNON.Vec3(b.x, b.y, b.z), { collisionFilterMask: 1, skipBackfaces: true }, r); return r.hasHit ? r.distance : -1; },
    step(dt) { world.step(1 / 60, dt, 4); }
  };
  api.place(START.x, START.z, START.yaw);
  return api;
}
