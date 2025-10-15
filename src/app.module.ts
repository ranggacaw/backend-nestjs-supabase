import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HeroController } from './hero/hero.controller';
import { BlogListController } from './blog/blog.controller';
import { SupabaseService } from './supabase/supabase.service';

@Module({
  imports: [],
  controllers: [AppController, HeroController, BlogListController],
  providers: [AppService, SupabaseService],
})
export class AppModule {}
