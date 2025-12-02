export interface BlogPost {
    id: number;
    title: string;
    description: string;
    date: string;
    comments: number; // 댓글 수
    likes: number;    // 좋아요 수
    imageUrl: string;
    author: {
        name: string;
        avatarUrl: string;
    };
    detail: string;
}