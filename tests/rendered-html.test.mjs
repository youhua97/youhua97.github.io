import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../dist/client/index.html", import.meta.url);
const english = new URL("../dist/client/en/index.html", import.meta.url);

test("exports a complete Chinese single-page academic homepage", async () => {
  const html = await readFile(root, "utf8");
  assert.match(html, /Youhua Li/);
  assert.match(html, /研究方向/);
  assert.match(html, /教育背景/);
  assert.match(html, /研究经历/);
  assert.match(html, /学术服务/);
  assert.doesNotMatch(html, /荣誉与奖励/);
  assert.match(html, /Business Journals/);
  assert.match(html, /AI Conference\/ Journals/);
  assert.match(html, /Google Scholar/);
  assert.doesNotMatch(html, /<details|codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("exports the matching complete English single-page homepage", async () => {
  const html = await readFile(english, "utf8");
  assert.match(html, /Ph\.D\. Student in Financial Decision Analytics/);
  assert.match(html, />Research</);
  assert.match(html, />Publications</);
  assert.match(html, />Education</);
  assert.match(html, /Research Experience/);
  assert.match(html, /Professional Service/);
  assert.doesNotMatch(html, /Honors &amp; Awards/);
});

test("omits News and ORCID while retaining Scholar and the WSDM paper", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    assert.doesNotMatch(html, /最新动态|最新录用成果|>News<|#news|id="news"|Wonderful news!|Latest acceptances/);
    assert.doesNotMatch(html, /orcid|0009-0006-1290-3604/i);
    assert.match(html, /scholar\.google/);
    assert.match(html, /WSDM Findings \(Accepted\)/);
  }
});

test("moves the four accepted CIKM 2026 papers into published work", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Business Journals</h3>");
    const publishedStart = html.indexOf("<h3>AI Conference/ Journals</h3>");
    assert.ok(reviewStart >= 0 && publishedStart > reviewStart);
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const publishedMarkup = html.slice(publishedStart);
    assert.equal((reviewMarkup.match(/class="paper-item"/g) ?? []).length, 5);
    assert.doesNotMatch(reviewMarkup, /CIKM 2026/);
    for (const title of [
      "Risk-Aware Reranking for Agentic Tool Retrieval",
      "Recommender System as Slow and Fast Thinkers",
      "ClinSDT: LLM-Encoded Clinical Semantic Guidance",
      "On the Role of Language Representations in Auto-Bidding",
    ]) {
      assert.doesNotMatch(reviewMarkup, new RegExp(title));
      assert.match(publishedMarkup, new RegExp(title));
    }
    assert.equal((publishedMarkup.match(/<em>CIKM 2026<\/em>/g) ?? []).length, 4);
  }
});

test("moves Latent Reward Steering from under review to Findings of EMNLP 2026", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Business Journals</h3>");
    const publishedStart = html.indexOf("<h3>AI Conference/ Journals</h3>");
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const publishedMarkup = html.slice(publishedStart);
    assert.doesNotMatch(reviewMarkup, /Latent Reward Steering/);
    assert.match(publishedMarkup, /Latent Reward Steering/);
    assert.match(publishedMarkup, /<em>Findings of EMNLP 2026<\/em>/);
    assert.match(publishedMarkup, /https:\/\/arxiv\.org\/abs\/2606\.00726/);
  }
});

test("excludes the removed submissions from both homepages", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    for (const title of [
      "QCT: A Calibrated Risk Interface for Fully Invested Portfolio Allocation",
      "α-Routing: Test-Time Skill Adaptation for Trading Agents via Counterfactual Valuation",
      "Beyond Uncertainty Reduction: Calibrated Planning for Interactive Diagnosis",
      "From Relevance to Validity: Zero-Shot Tool Selection via Functional and Contextual Validation",
      "Chain of Mindset: Reasoning with Adaptive Cognitive Modes",
      "Depth as a Candidate Source: Portfolio Allocation for Recurrent Test-Time Scaling in Large Language Models",
      "From One Goal to Full-Call Success: Agent Reinforcement Learning with Reusable Experience for Autonomous IVR Navigation",
      "EVE-Bench: Entropy-Guided Benchmarking and Evaluation for Frontier Video Generation Models",
      "SMKT-LLM: Semantic Mapping for Knowledge Tracing with Large Language Models",
      "GIFT: LLM-Guided State-Reward Interface for Financial Reinforcement Learning",
      "SkillPortrait: From Task-First Benchmarking to Skill-Centered Assessment of LLM Agent Skills",
    ]) {
      assert.ok(!html.includes(title), title);
    }
  }
});

test("keeps the POMS and OR manuscripts in order", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Business Journals</h3>");
    const publishedStart = html.indexOf("<h3>AI Conference/ Journals</h3>");
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const poms = reviewMarkup.indexOf("LLM-Assisted Scheduling Policy Design and Refinement");
    const or = reviewMarkup.indexOf("Principled Inference-Time Scaling");
    const advertising = reviewMarkup.indexOf("Execution Authority in Digital Advertising: Coordinating Autobidding and Campaign Control");
    const mcts = reviewMarkup.indexOf("Deliberation-Gated MCTS");
    assert.ok(poms >= 0 && advertising > poms && or > advertising && mcts > or);
    const mctsMarkup = reviewMarkup.slice(mcts, reviewMarkup.indexOf("</li>", mcts));
    assert.ok(mctsMarkup.includes("Production and Operations Management (Under Review)"));
    const schedulingMarkup = reviewMarkup.slice(poms, reviewMarkup.indexOf('</li>', poms));
    assert.match(schedulingMarkup, /Production and Operations Management \(Reject and Resubmit\)/);
    assert.doesNotMatch(reviewMarkup, /Revise &amp; Resubmit/);
    const advertisingMarkup = reviewMarkup.slice(advertising, reviewMarkup.indexOf('</li>', advertising));
    assert.match(advertisingMarkup, /<strong>Youhua Li<\/strong>, Yiqi Sun, Chang Liu, Zuojun \(Max\) Shen, Houmin Yan/);
    assert.match(advertisingMarkup, /Production and Operations Management \(Under Review\)/);
    const orMarkup = reviewMarkup.slice(or, reviewMarkup.indexOf('</li>', or));
    assert.match(orMarkup, /Yiqi Sun\*, <strong>Youhua Li\*<\/strong>, Zuojun \(Max\) Shen, Houmin Yan/);
    assert.match(reviewMarkup, /researchgate\.net\/publication\/411058050_LLM-Assisted_Scheduling_Policy_Design_and_Refinement/);
    assert.doesNotMatch(reviewMarkup, /Youhua Li, et al\./);
  }
});

test("lists only accepted or published AI papers", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const ai = html.split("<h3>AI Conference/ Journals</h3>")[1].split("</section>")[0];
    assert.equal((ai.match(/class="paper-item"/g) ?? []).length, 24);
    const omni = ai.split("</li>").filter((item) => item.includes("OmniFigure: Unifying Representation for Data Visualization"));
    assert.equal(omni.length, 1);
    assert.equal(omni[0].split('href="https://openreview.net/forum?id=j4keDnV1cs"').length - 1, 2);
    assert.ok(omni[0].includes("ICLR 2027 (Accepted)"));
    assert.ok(omni[0].includes("Yongxin Ni, <strong>Youhua Li</strong>, Ronghao Chen, Zaoqu Liu"));
    assert.doesNotMatch(ai, /under review|submitted|resubmit|<em>arXiv<|2403\.17372/i);
    assert.match(ai, /WSDM 2027 Short Paper/);
  }
});

test("places education before research and removes working papers", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    assert.ok(html.indexOf('id="education"') < html.indexOf('id="research"'));
    assert.doesNotMatch(html, /Working Papers|FastSlow-MCTS|Online Assortment Optimization/);
  }
});

test("uses a non-photographic avatar and keeps all paper metadata in English", async () => {
  const html = await readFile(root, "utf8");
  assert.match(html, /doraemon-avatar\.png/);
  assert.match(html, /戴学位帽、手持书本的哆啦A梦插画头像/);
  assert.match(html, /CIKM/);
  assert.match(html, /ECCV/);
  assert.match(html, /Knowledge-Based Systems/);
  assert.match(html, /Operations Research \(Reject and Resubmit\)/);
  assert.equal((html.match(/class="paper-item"/g) ?? []).length, 29);
  const visibleProfile = html.slice(
    html.indexOf('<section class="profile"'),
    html.indexOf('<section class="content-section" id="education"'),
  );
  assert.doesNotMatch(visibleProfile, /香港城市大学商学院前院长、讲座教授/);
  assert.doesNotMatch(visibleProfile, /香港大学副校长、中国工程院院士/);
  assert.match(html, /香港城市大学商学院前院长；合作导师：申作军/);
  assert.doesNotMatch(html, /香港大学副校长、中国工程院院士/);
  for (const file of [root, english]) {
    const page = await readFile(file, "utf8");
    assert.match(page, /id="ventures"/);
    const ventures = page.split('id="ventures"')[1].split("</section>")[0];
    assert.equal((ventures.match(/<article>/g) ?? []).length, 1);
    const company = file === root ? "决曦智能 · Decilix" : "Decilix · 决曦智能";
    const link = ventures.match(/<h3><a ([^>]+)>([^<]+)<\/a><\/h3>/);
    assert.equal(link?.[2], company);
    assert.ok(link[1].includes('href="https://www.decilix.com/zh-cn"'));
    assert.match(ventures, /GeneQuant/);
    assert.equal((ventures.match(/<li>/g) ?? []).length, 3);
    assert.doesNotMatch(page, /方曦|Fangxi|Eupalo|GoEO/i);
  }
  const en = await readFile(english, "utf8");
  assert.match(en, /Ph.D. supervisor: Prof. Houmin Yan/);
  assert.match(en, /Research mentor \(collaboration\): Prof. Zuojun/);
});

test("applies the requested research copy and professional service updates", async () => {
  const html = await readFile(root, "utf8");
  assert.match(html, /金融决策分析与运筹学/);
  assert.match(html, /FinTech, Web3 &amp; Quantitative Finance/);
  assert.doesNotMatch(html, /我希望让 AI 不只是生成答案/);
  assert.doesNotMatch(html, /以下论文信息全部使用英文/);
  assert.match(html, /Senior Program Committee/);
  assert.match(html, /CIKM 2026/);
  assert.match(html, /WSDM 2026/);
  assert.match(html, /ACM MM 2024 \/ 2025 \/ 2026/);
});


test("keeps only UTD24 manuscripts in Business Journals", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const review = html.slice(html.indexOf("<h3>Business Journals</h3>"), html.indexOf("<h3>AI Conference/ Journals</h3>"));
    const items = review.match(/<li class="paper-item"[\s\S]*?<\/li>/g) ?? [];
    assert.equal(items.length, 5);
    assert.ok(items[0].includes("Compiling Operational Knowledge for Dynamic Assortment: LLM-Guided Policy Learning under Resource Constraints"));
    assert.ok(items[0].includes("<strong>Youhua Li</strong>, Xinyu Fang, Yiqi Sun, Houmin Yan, Zuo-Jun Max Shen"));
    assert.ok(items[0].includes("Management Science (Under Review)"));
    assert.match(items[0], /2026/);
    for (const item of items) assert.match(item, />UTD24</);
    assert.doesNotMatch(review, /TPAMI|Pattern Analysis and Machine Intelligence/);
    for (const title of [
      "LLM-Assisted Scheduling Policy Design and Refinement: Evidence Across Queueing Networks, Job-Shop Scheduling, and Ride-Hailing Dispatch",
      "Execution Authority in Digital Advertising: Coordinating Autobidding and Campaign Control",
      "Principled Inference-Time Scaling: A Unified Framework for LLM-Based Optimization Modeling",
      "Deliberation-Gated MCTS: A Hybrid Reasoning Algorithm for Automated Optimization Modeling",
    ]) {
      assert.equal(items.filter((item) => item.includes(title)).length, 1, title);
    }
  }
});
