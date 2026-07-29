import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { ReportsController } from './reports/reports.controller';
import { ReportsModule } from './reports/reports.module';
import {TypeOrmModule} from '@nestjs/typeorm';
import {User} from './users/user.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'better-sqlite3',
    database: 'db.sqlite',
    entities: [User],
    synchronize: true
  }),UsersModule, ReportsModule],
  controllers: [AppController ],
  providers: [AppService],
})
export class AppModule {}
