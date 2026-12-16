export interface DummyData {
  _id: string;
  url: string;
  title: string;
  summary: string;
  author: string;
  post_date: Date;
  update_date: Date;
  thumb_url?: string;
  keywords?: string; // comma separated
}
