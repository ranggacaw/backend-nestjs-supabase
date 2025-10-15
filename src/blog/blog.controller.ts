import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

interface Blog {
  title: string;
  description: string;
}
@Controller('blog')
export class BlogListController {
  constructor(private readonly supabaseService: SupabaseService) {}

  @Get('/list')
  async index(@Res({ passthrough: true }) response) {
    
    try {
      const blogData = await this.supabaseService.getBlogData();
      response.json({
        title: 'Blog List',
        data: blogData,
      });
    } catch (error) {
      response.status(500).json({
        title: 'Error',
        message: 'Failed to fetch blog data',
        error: error.message,
      });
    }
  }

  @Post('/create')
  async create(@Body() body: Blog): Promise<{
    success: boolean;
    message: string;
    data?: Blog[];
    error?: string;
  }> {
    try {
      const {data, error} = await this.supabaseService.client
      .from('blog')
      .insert({
        title: body.title,
        description: body.description
      })
      .select();

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: 'Blog created successfully',
        data: data as Blog[]
      };
    } catch (error: any) {
      return {
        success: false,
        message: 'Failed to create blog',
        error: error.message
      }
    }
  }
}
