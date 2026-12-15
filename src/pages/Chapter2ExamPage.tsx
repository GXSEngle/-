import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import { ChapterExam } from '@/content/ch2/exam';

export function Chapter2ExamPage() {
  useEffect(() => {
    document.title = '第二章综合测试｜线性代数：结构、计算与直觉';
  }, []);

  return (
    <div className="standard-page exam-page">
      <div className="page-inner">
        <div className="page-topline no-print">
          <Link to="/chapter/2" className="page-topline-link">第二章 · 矩阵</Link>
          <span aria-hidden="true">/</span>
          <span>综合测试</span>
        </div>
        <header className="exam-hero">
          <span className="page-kicker">Chapter test · Chapter 02</span>
          <h1 className="exam-title">第二章 · <span className="nowrap">综合测试</span></h1>
          <p className="exam-lede">
            覆盖矩阵的概念、运算、逆矩阵与伴随矩阵、分块矩阵、矩阵的秩与初等变换。题型按期中风格组织：
            选择 28 分、填空 20 分、计算 32 分、综合 20 分；建议闭卷 120 分钟完成。
          </p>
          <div className="exam-meta-bar">
            <span><Clock3 size={15} aria-hidden="true" /> 建议 120 分钟</span>
            <span>满分 100 分</span>
            <span>选择 7 · 填空 5 · 计算 4 · 综合 2</span>
            <span>带计时 · 交卷后自动判分</span>
          </div>
          <div className="exam-scope-note">
            <strong>范围说明：</strong> 本卷只覆盖第二章；第三章的向量空间、第四章的一般线性方程组与第五章的特征值不在范围内。
            题目均为原创，只参考期中试卷的题型与命题习惯，不照搬原题。综合题采用“结果自动判分 + 步骤分自评”，请先写出完整推导再提交。
          </div>
        </header>

        <ChapterExam />

        <div className="exam-after no-print">
          <div>
            <span className="page-kicker">After the paper</span>
            <p>交卷后先看错题解析，再回到五层训练查漏补缺；不要只背答案。</p>
          </div>
          <div className="exam-after-actions">
            <Link to="/chapter/2/practice" className="btn btn--ghost">
              <ArrowLeft size={15} aria-hidden="true" /> 回到五层训练
            </Link>
            <Link to="/chapter/2" className="btn btn--primary">
              回到第二章正文 <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
