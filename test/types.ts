import { mount } from 'tsubo-atlas';

const atlas = mount(document.createElement('div'), { points: 'LI4' });
atlas.destroy();

// @ts-expect-error points must be text
mount(document.createElement('div'), { points: 4 });
