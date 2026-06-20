import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigatingcomponent/welcome/welcome.component';
import { AboutComponent } from './navigatingcomponent/about/about.component';
import { ProjectComponent } from './navigatingcomponent/project/project.component';
import { AchivementComponent } from './navigatingcomponent/achivement/achivement.component';

const routes: Routes = [
  {
    path:'welcome',component:WelcomeComponent

},
{
  path:'about',component:AboutComponent
},
{
  path:'project',component:ProjectComponent
},
{
  path:'achivement',component:AchivementComponent
},
{
  path:'**',component:WelcomeComponent
}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
