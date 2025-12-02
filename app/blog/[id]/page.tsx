import { mockPosts } from "../../mock/mockdata";

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = mockPosts.find((p) => p.id === Number(id));

    if (!post) {
        return <div>Post not found</div>;
    }

    return (
        <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem" }}>{post.title}</h1>

            <div style={{ marginBottom: "2rem", color: "#444" }}>
                {post.detail}
            </div>

            <hr style={{ margin: "2rem 0", border: "0", borderTop: "1px solid #eee" }} />

            <div style={{ display: "flex", gap: "1rem", color: "#666", fontSize: "0.9rem" }}>
                <span>{post.date}</span>
                <span>By {post.author.name}</span>
            </div>
        </div>
    );
}
