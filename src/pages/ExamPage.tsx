import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock3, Printer } from 'lucide-react';
import { ChapterExam } from '@/content/ch1/exam';

export function ExamPage() {
  useEffect(() => {
    document.title = '第一章期中风格专项卷｜线性代数：结构、计算与直觉';
  }, []);

  return (
    <div className="standard-page exam-page">
      <div className="page-inner">
        <div className="page-topline no-print">
          <Link to="/" className="page-topline-link">第一章 · 行列式</Link>
          <span aria-hidden="true">/</span>
          <span>期中风格专项卷</span>
        </div>
        <header className="exam-hero">
          <span className="page-kicker">Mock exam · Chapter 01</span>
          <h1 className="exam-title">第一章 · <span className="nowrap">期中风格专项卷</span></h1>
          <p className="exam-lede">
            本卷只覆盖第一章「行列式」，题型结构、分值分布与命题风格参考你提供的期中试卷：
            选择 24 分、填空 20 分、应用 56 分，建议 120 分钟闭卷完成。
          </p>
          <div className="exam-meta-bar">
            <span><Clock3 size={15} aria-hidden="true" /> 建议 120 分钟</span>
            <span>满分 100 分</span>
            <span>闭卷 · 只带笔和草稿纸</span>
            <button type="button" className="exam-print-btn no-print" onClick={() => window.print()}>
              <Printer size={15} aria-hidden="true" /> 打印试卷
            </button>
          </div>
          <div className="exam-scope-note">
            <strong>范围说明：</strong> 真实期中卷还包含第二章的伴随矩阵、矩阵方程与秩；本卷有意只考第一章，矩阵部分已在第二章完整讲解，并配有带计时、自动判分与步骤自评的第二章综合测试。
            全卷题目均为原创，不照搬原卷，但保留“先观察结构、再动笔”的命题风格。
          </div>
        </header>

        <ChapterExam />

        <div className="exam-after no-print">
          <div>
            <span className="page-kicker">After the paper</span>
            <p>批改后，回到五层训练查漏补缺；不要只记住答案。</p>
          </div>
          <div className="exam-after-actions">
            <Link to="/practice" className="btn btn--ghost">
              <ArrowLeft size={15} aria-hidden="true" /> 回到五层训练
            </Link>
            <Link to="/" className="btn btn--primary">
              回到第一章正文 <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
