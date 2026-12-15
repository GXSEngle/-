import { Link } from 'react-router-dom';
import { QuestionView } from '@/components/quiz/QuestionView';
import { WrittenQuestion } from '@/components/quiz/WrittenQuestion';
import { M } from '@/components/ui/Tex';
import { PRACTICE_LAYERS } from './practice-data';

export function ChapterPractice() {
  return (
    <div className="practice-content">
      <div className="exam-paper-instructions">
        <strong>怎么用第二章的五层坡道</strong>
        <ol>
          <li>
            共 20 题：17 道即时判分题（单选、多选、判断、数值、表达式、多空、矩阵）与 3 道书面题（L4 一道、L5 两道）。
            先独立作答，提交后再看解析；书面题先写完整步骤，再点「我已写完，对照解答」。
          </li>
          <li>
            每一层先读“策略说明”，做完统计一次正确率。某层错一半以上，回到对应小节重读例题与实验，而不是继续硬刷下一层。
          </li>
          <li>
            书面题按考试标准写关键步骤：求逆要写清可逆依据与行变换（或伴随矩阵）；矩阵方程要写清移项、提公因子、左乘还是右乘逆矩阵；参数题要写全分类。
          </li>
          <li>
            五层做完后，去{' '}
            <Link to="/chapter/2/exam" className="text-link" style={{ fontSize: 'inherit', display: 'inline' }}>
              第二章综合测试（100 分，带计时）
            </Link>{' '}
            限时 120 分钟，按考试节奏写一遍。
          </li>
        </ol>
      </div>

      {PRACTICE_LAYERS.map((layer) => {
        const total = layer.questions.length + layer.written.length;
        const titleId = `practice-${layer.code.toLowerCase()}-title`;
        return (
          <section
            key={layer.code}
            className="practice-layer"
            id={`practice-${layer.code.toLowerCase()}`}
            aria-labelledby={titleId}
          >
            <div className="practice-layer-head">
              <div className="practice-layer-main">
                <span className="practice-layer-code" aria-hidden="true">
                  {layer.code}
                </span>
                <div>
                  <h2 id={titleId}>{layer.title}</h2>
                  <p>{layer.strategy}</p>
                </div>
              </div>
              <div className="practice-layer-meta">{layer.meta}</div>
            </div>

            <div className="quiz-list">
              {layer.questions.map((question, index) => (
                <QuestionView
                  key={question.id}
                  question={question}
                  number={index + 1}
                  total={total}
                />
              ))}
              {layer.written.map((question) => (
                <WrittenQuestion key={question.id} question={question} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="exam-answer-key-note">
        <strong>做完之后：</strong>不要只对答案。把错题按「概念不清 / 公式记错 / 顺序写反 / 计算失误 / 步骤不完整」分类；
        书面题对照评分要点，检查自己是否写全了「依据 + 关键一步 + 结论」。确认五层都稳定后，再用综合测试限时自测。
        测试中还会出现 <M>{String.raw`A^{T}A=9E`}</M> 型行列式、含参数秩与矩阵方程综合题，建议先把 L4、L5 的书面题完整写一遍。
      </div>
    </div>
  );
}
