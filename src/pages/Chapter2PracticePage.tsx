import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { ChapterPractice } from '@/content/ch2/practice';

export function Chapter2PracticePage() {
  useEffect(() => {
    document.title = '第二章五层训练｜线性代数：结构、计算与直觉';
  }, []);

  return (
    <div className="standard-page practice-page">
      <div className="page-inner">
        <div className="page-topline">
          <Link to="/chapter/2" className="page-topline-link">第二章 · 矩阵</Link>
          <span aria-hidden="true">/</span>
          <span>五层训练</span>
        </div>
        <header className="training-hero">
          <span className="page-kicker">Practice · L1–L5</span>
          <h1 className="training-title">
            五层训练：
            <br />
            把<span className="nowrap">“会算”</span>练成<span className="nowrap">“写对”</span>。
          </h1>
          <p className="training-lede">
            矩阵题的门槛通常不在“会不会”，而在“顺序对不对、条件有没有写、步骤全不全”。这五层从概念识别、基础计算，一路走到
            性质运用、综合计算与证明；每层都标明训练目标与使用方式。
          </p>
          <div className="training-meta">
            <span><Layers size={14} aria-hidden="true" /> L1–L5 五层 · 20 题</span>
            <span>17 道即时判分 + 3 道书面题</span>
            <span>答案与解析在提交后出现</span>
            <Link to="/chapter/2/exam" className="training-meta-link">
              去做 100 分综合测试 <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </header>
        <ChapterPractice />
        <div className="training-footer">
          <div>
            <span className="page-kicker">Next step</span>
            <p>限时 120 分钟，带计时、自动判分与步骤自评。</p>
          </div>
          <Link to="/chapter/2/exam" className="btn btn--primary btn--large">
            进入第二章综合测试
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
