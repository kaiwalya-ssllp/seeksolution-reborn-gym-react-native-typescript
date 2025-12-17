export interface IPost {
  name?: string;
  id?: string;
  title?: string;
  content?: string;
  picture_path?: string;
  picture?: string;
  status?: string;
  created_at?: string;
  updated_at?: string;
  type?: PostMediaType.PICTURE | PostMediaType.VIDEO;
  video?: string;
  video_path?: string;
  postType?: string;
  totalLike?: number;
  is_like_by_me?: number;
  postedBy?: string;
  postById?: string;
  postByPicturePath?: string;
  postByPicture?: string;
  postByRole?: string;
}

export const enum PostMediaType {
  VIDEO = 'Video',
  PICTURE = 'Picture',
}

export const enum PostType {
  ARTICLE = 'Article',
  STORY = 'Story',
}