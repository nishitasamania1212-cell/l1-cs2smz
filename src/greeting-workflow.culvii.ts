import { Workflow, Step } from '@culvii/kit';

function createProjectStatusWorkflow() {
  const trigger = new Step({
    id: 'manual-trigger',
    name: 'Manual Trigger',
    type: 'manualTrigger',
  });

  const buildProject = new Step({
    id: 'build-project',
    name: 'Build Project',
    type: 'core.set',
    params: {
      values: {
        projectName: 'l1-cs2smz',
        owner: 'Nishita',
      },
    },
  });

  const buildStatus = new Step({
    id: 'build-status',
    name: 'Build Status',
    type: 'core.set',
    params: {
      values: {
        statusLine: "Project: {{ $('Build Project').json.projectName }} | Owner: {{ $('Build Project').json.owner }} | Status: In Progress",
      },
    },
  });

  trigger.connectTo(buildProject);
  buildProject.connectTo(buildStatus);

  return new Workflow({
    id: 'l1-cs2smz',
    name: 'l1-cs2smz',
    steps: [trigger, buildProject, buildStatus],
  });
}

createProjectStatusWorkflow();
