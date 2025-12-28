import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './template/user-list/user-list.component';
import { UserCreateComponent } from './template/user-create/user-create.component';
import { UserEditComponent } from './template/user-edit/user-edit.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'user-list',
    pathMatch: 'full',
  },
  {
    path: 'user-list',
    component: UserListComponent,
  },
  {
    path: 'user-create',
    component: UserCreateComponent,
  },
  {
    path: 'user-edit',
    component: UserEditComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
