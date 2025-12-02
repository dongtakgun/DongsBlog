import { BlogPost } from "../types/type";

export const mockPosts: BlogPost[] = [
    {
        id: 1,
        title: "2년 차 주니어가 15년 차 개발자와 사이드 프로젝트를 하며 배운 점",
        description: "감사하게도, 사이드 프로젝트를 함께 해보자는 제안을 받았다. 구직 활동을 막 시작했을 무렵, 15년 차 풀스택 개발자 원더님으로부터였다. 그 당시...",
        date: "2024년 3월 15일",
        comments: 4,
        likes: 78,
        imageUrl: "https://placehold.co/600x320/png?text=Side+Project",
        author: {
            name: "Yoon Robin",
            avatarUrl: "https://placehold.co/50x50/333/fff?text=YR"
        },
        detail: "이것은 내용이야1"
    },
    {
        id: 2,
        title: "넋두리",
        description: "2021년 11월 1일, 나는 부리나케 회사에 입사했다. 그리고 지금까지, 나는 무엇을 했는가?",
        date: "2025년 11월 15일",
        comments: 3,
        likes: 28,
        imageUrl: "https://placehold.co/600x320/png?text=Diary",
        author: {
            name: "Mindjack",
            avatarUrl: "https://placehold.co/50x50/555/fff?text=MJ"
        },
        detail: "이것은 내용이야1"
    },
    {
        id: 3,
        title: "TypeScript 왜 써야 할까?",
        description: "자바스크립트의 단점을 보완하는 타입스크립트의 장점과 기본 문법에 대해 소개합니다. 정적 타이핑이 가져다주는 안정성에 대해...",
        date: "2024년 3월 5일",
        comments: 12,
        likes: 150,
        imageUrl: "https://placehold.co/600x320/png?text=TypeScript",
        author: {
            name: "Tech Lover",
            avatarUrl: "https://placehold.co/50x50/222/fff?text=TL"
        },
        detail: "이것은 내용이야1"
    },
    {
        id: 4,
        title: "모던 CSS 트렌드",
        description: "Tailwind CSS, Styled Components 등 현대적인 CSS 스타일링 방법에 대한 비교 분석.",
        date: "2024년 2월 28일",
        comments: 0,
        likes: 45,
        imageUrl: "https://placehold.co/600x320/png?text=CSS",
        author: {
            name: "Design Guru",
            avatarUrl: "https://placehold.co/50x50/888/fff?text=DG"
        },
        detail: "이것은 내용이야1"
    },
];

export default mockPosts;