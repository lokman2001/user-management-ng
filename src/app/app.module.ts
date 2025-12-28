import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './component/header/header.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { UserTableComponent } from './component/user-table/user-table.component';
import { InputFormComponent } from './component/input-form/input-form.component';
import { UserListComponent } from './template/user-list/user-list.component';
import { UserCreateComponent } from './template/user-create/user-create.component';
import { UserEditComponent } from './template/user-edit/user-edit.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    NavbarComponent,
    UserTableComponent,
    InputFormComponent,
    UserListComponent,
    UserCreateComponent,
    UserEditComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
