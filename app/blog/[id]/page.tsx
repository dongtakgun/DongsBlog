"use client" // 클라이언트 컴포넌트

import { useRouter, useParams } from "next/navigation"; // useParams 추가
import { mockPosts } from "../../mock/mockdata";

// props에서 params를 아예 제거해도 됩니다.
export default function BlogPost() {

    const params = useParams(); // 여기서 URL 파라미터를 가져옵니다.
    const router = useRouter();

    // params.id는 문자열 혹은 배열일 수 있으므로 형변환에 주의
    const id = params.id as string;

    const post = mockPosts.find((p) => p.id === Number(id));

    if (!post) {
        return <div>Post not found</div>;
    }

    // ... 버튼 이벤트 핸들러들 ...
    const onClickButton = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        router.push("/");
    }
    const onClickDeleteButton = (e: React.MouseEvent<HTMLButtonElement>) => {
        // 실제 삭제 로직은 여기에 들어감
        router.push("/");
    }
    const onClickUpdateButton = (e: React.MouseEvent<HTMLButtonElement>) => {
        // 수정 페이지로 이동 로직 등
        router.push("/");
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

            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
                <button onClick={onClickButton}>메인 페이지로 돌아가기</button>
                <button onClick={onClickDeleteButton}>삭제</button>
                <button onClick={onClickUpdateButton}>수정</button>
            </div>
        </div>
    );
}