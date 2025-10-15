import { Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common';
import { response } from 'express';

@Controller('hero')
export class HeroController {
  @Get('/')
  index(@Res({ passthrough: true }) response) {
    response.cookie('description', 'This is cookie description');
    response.json({
      title: 'Hello Hero',
    });
  }

  @Get('/create')
  create(@Res({ passthrough: true }) response): string {
    response.cookie('name', 'John');
    return 'hello hero create';
  }

  @Post('/store')
  store(@Req() request, @Res() response) {
    response.json(request.body);
  }
}
