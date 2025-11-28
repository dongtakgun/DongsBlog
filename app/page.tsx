import Link from "next/link";
import "./globals.css";
import mockPosts from "./mock/mockdata";
import { BlogPost } from "./types/type";
import style from "./page.module.css";

export default function mainPage() {
  return (
    <div className={style.mainContainer}>
      {/* 블로그 글 그리드 영역 */}
      <div className={style.postGrid}>
        {mockPosts.map((post: BlogPost) => (
          <article key={post.id} className={style.postCard}>
            <Link href={`/posts/${post.id}`} className={style.postLink}>
              {/* 1. 썸네일 이미지 */}
              <div className={style.cardImageWrapper}>
                {/* next/image를 쓰면 좋지만 편의상 img 태그 사용 */}
                <img src={post.imageUrl} alt={post.title} className={style.cardImage} />
              </div>

              {/* 2. 본문 내용 (제목, 설명, 날짜/댓글) */}
              <div className={style.cardContent}>
                <h3 className={style.cardTitle}>{post.title}</h3>
                <p className={style.cardDesc}>{post.description}</p>
                <div className={style.cardSubInfo}>
                  <span>{post.date}</span>
                  <span className={style.separator}>·</span>
                  <span>{post.comments}개의 댓글</span>
                </div>
              </div>
            </Link>

            {/* 3. 카드 하단 (작성자, 좋아요) - 링크 밖으로 분리 가능하지만 여기선 스타일 통일을 위해 포함 */}
            <div className={style.cardFooter}>
              <div className={style.authorInfo}>
                <img src={post.author.avatarUrl} alt={post.author.name} className={style.authorAvatar} />
                <span className={style.byText}>by</span>
                <span className={style.authorName}>{post.author.name}</span>
              </div>
              <div className={style.likesInfo}>
                <span className={style.heartIcon}>♥</span>
                <span className={style.likesCount}>{post.likes}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
