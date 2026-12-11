export interface PostModel {
  // Text, not a number: json-server v1 gives new posts text ids such as "b8g1NSX45A0", and
  // turns existing ids into text when a post is updated.
  id: string;
  authorId: number;
  author: string;
  date: string;
  title: string;
  content: string;
}
