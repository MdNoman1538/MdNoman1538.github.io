// The projects in the order Home shows them: real users first, then what a visitor can open and try.
import aiBuildPlaybook from './ai-build-playbook.mjs';
import arcticTigers from './arctic-tigers.mjs';
import farmai from './farmai.mjs';
import learningSite from './learning-site.mjs';
import prWorld from './pr-world.mjs';
import projectViewer from './project-viewer.mjs';
import { projectPage, validate } from './render.mjs';
import roadRisk from './road-risk.mjs';

export const PROJECTS = [arcticTigers, prWorld, projectViewer, roadRisk, learningSite, aiBuildPlaybook, farmai].map(validate);

const at = (i) => PROJECTS[(i + PROJECTS.length) % PROJECTS.length];
export const projectPages = PROJECTS.map((p, i) => projectPage(p, at(i - 1), at(i + 1)));
