import { Body, Controller, Delete, Get, Param, Post, Res } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

interface Blog {
  id: number;
  title: string;
  description: string;
}

@Controller('blog')
export class BlogListController {
  constructor(private readonly supabaseService: SupabaseService) {}

  // untuk liat all list blog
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

  // untuk membuat blog baru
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

  // untuk delete blog
  @Delete('/delete/:id')
  async delete(@Param('id') id: number): Promise<any> {
    try {
      const { data, error } = await this.supabaseService.client
      .from('blog')
      .delete()
      .eq('id', id)
      .select();

      if (error) {
        throw new Error(error.message);
      }

      // cek apakah ada data yang dihapus atau tidak
      if (!data || data.length === 0) {
        return {
          success: false,
          message: `No blog found with id: ${id}`,
        }
      }

      // kalau berhasil dihapus, kembalikan data yang dihapus
      return {
        success: true,
        message: `Blog with id: ${id} deleted successfully`,
        data: data as Blog[]
      }

    } catch (error) {
      return {
        success: false,
        message: 'Failed to delete blog',
        error: error.message,
      }
    }
  }
}
