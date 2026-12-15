import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { ChapterPractice } from '@/content/ch1/practice';

export function PracticePage() {
  useEffect(() => {
    document.title = '第一章五层训练｜线性代数：结构、计算与直觉';
  }, []);

  return (
    <div className="standard-page practice-page">
      <div className="page-inner">
        <div className="page-topline">
          <Link to="/" className="page-topline-link">第一章 · 行列式</Link>
          <span aria-hidden="true">/</span>
          <span>五层训练</span>
        </div>
        <header className="training-hero">
          <span className="page-kicker">Practice · L1–L5</span>
          <h1 className="training-title">
            五层训练：
            <br />
            把<span className="nowrap">“会一点”</span>练成<span className="nowrap">“稳得住”</span>。
          </h1>
          <p className="training-lede">
            这不是一张越难越好的题单，而是一条从概念识别到规律探索的坡道。每一层都标了它训练什么、该怎么用；
            如果某一层错得多，回到对应小节，而不是继续硬刷下一层。
          </p>
          <div className="training-meta">
            <span><Layers size={14} aria-hidden="true" /> L1–L5 五层</span>
            <span>覆盖第一章全部核心知识</span>
            <span>答案与解析在提交后出现</span>
            <Link to="/exam" className="training-meta-link">去刷 100 分专项卷 <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
        </header>
        <ChapterPractice />
        <div className="training-footer">
          <div>
            <span className="page-kicker">Next step</span>
            <p>限时 120 分钟，按考试格式写一遍。</p>
          </div>
          <Link to="/exam" className="btn btn--primary btn--large">
            进入期中风格专项卷
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
