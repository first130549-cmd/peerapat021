import { renderabout } from './about/skills';
import { renderhome } from './home';
import { renderprojects } from './projects/projects';


function renderApp(){
  const path = window.location.pathname;
  if(path=='/'){
    renderhome();
  };

  if(path=='/Skills'){
    renderabout();
  }

  if(path=='/projects'){
    renderprojects();
  }
}

renderApp();
