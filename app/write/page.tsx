"use client";


import { useState } from "react";
import styles from "./write.module.css";

export default function WritePage() {
    //title state의 기본값은 빈문자열
    const [title, setTitle] = useState("");
    //content state의 기본값은 빈문자열
    const [content, setContent] = useState("");

    return (
        <div className={styles.container}>
            <h1 className={styles.label}>제목</h1>
            <textarea className={styles.titleInput} placeholder="제목" onChange={(e) => setTitle(e.target.value)} />
            <h1 className={styles.label}>내용</h1>
            <textarea className={styles.contentInput} placeholder="내용" onChange={(e) => setContent(e.target.value)} />
            <div className={styles.btnWrapper}>
                <button className={styles.saveBtn}>저장</button>
            </div>
        </div>
    );
}