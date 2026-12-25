import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../dist/client/index.html", import.meta.url);
const english = new URL("../dist/client/en/index.html", import.meta.url);

test("exports a complete Chinese single-page academic homepage", async () => {
  const html = await readFile(root, "utf8");
  assert.match(html, /Youhua Li/);
  assert.match(html, /最新动态/);
  assert.match(html, /研究方向/);
  assert.match(html, /教育背景/);
  assert.match(html, /研究经历/);
  assert.match(html, /学术服务/);
  assert.doesNotMatch(html, /荣誉与奖励/);
  assert.match(html, /Under Review/);
  assert.match(html, /Published \/ Accepted/);
  assert.match(html, /Google Scholar/);
  assert.doesNotMatch(html, /<details|codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("exports the matching complete English single-page homepage", async () => {
  const html = await readFile(english, "utf8");
  assert.match(html, /Ph\.D\. Student in Financial Decision Analytics/);
  assert.match(html, />News</);
  assert.match(html, />Research</);
  assert.match(html, />Publications</);
  assert.match(html, />Education</);
  assert.match(html, /Research Experience/);
  assert.match(html, /Professional Service/);
  assert.doesNotMatch(html, /Honors &amp; Awards/);
});

test("shows only the WSDM acceptance news dated 2026", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const newsMarkup = html.slice(html.indexOf('id="news"'), html.indexOf('id="research"'));
    assert.equal((newsMarkup.match(/class="news-item"/g) ?? []).length, 1);
    assert.match(newsMarkup, /has been accepted to WSDM Findings!/);
    assert.match(newsMarkup, /<time>2026<\/time>/);
    assert.doesNotMatch(newsMarkup, /CIKM|EMNLP|Latent Reward Steering|2027/);
    assert.match(html, /WSDM Findings \(Accepted\)/);
  }
});

test("moves the four accepted CIKM 2026 papers into published work", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Under Review</h3>");
    const publishedStart = html.indexOf("<h3>Published / Accepted</h3>");
    assert.ok(reviewStart >= 0 && publishedStart > reviewStart);
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const publishedMarkup = html.slice(publishedStart);
    assert.equal((reviewMarkup.match(/class="paper-item"/g) ?? []).length, 16);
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
    const reviewStart = html.indexOf("<h3>Under Review</h3>");
    const publishedStart = html.indexOf("<h3>Published / Accepted</h3>");
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const publishedMarkup = html.slice(publishedStart);
    assert.doesNotMatch(reviewMarkup, /Latent Reward Steering/);
    assert.match(publishedMarkup, /Latent Reward Steering/);
    assert.match(publishedMarkup, /<em>Findings of EMNLP 2026<\/em>/);
    assert.match(publishedMarkup, /https:\/\/arxiv\.org\/abs\/2606\.00726/);
  }
});

test("includes the added submissions and the supplied KBS submission metadata", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Under Review</h3>");
    const publishedStart = html.indexOf("<h3>Published / Accepted</h3>");
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    for (const title of [
      "From One Goal to Full-Call Success",
      "EVE-Bench: Entropy-Guided Benchmarking",
      "SMKT-LLM: Semantic Mapping for Knowledge Tracing with Large Language Models",
      "α-Routing: Test-Time Skill Adaptation for Trading Agents via Counterfactual Valuation",
    ]) {
      assert.match(reviewMarkup, new RegExp(title));
    }
    assert.doesNotMatch(reviewMarkup, /AAAI 2027/);
    assert.doesNotMatch(reviewMarkup, /ICASSP/i);
    const alphaStart = reviewMarkup.indexOf("<h4>α-Routing:");
    const alphaMarkup = reviewMarkup.slice(alphaStart, reviewMarkup.indexOf('</li>', alphaStart));
    assert.match(alphaMarkup, /<em>\(Under Review\)<\/em>/);
    assert.doesNotMatch(alphaMarkup, /Knowledge-Based Systems/);
    assert.match(alphaMarkup, /Yixuan Zhang, Sixu Chen, Boyi Zhang, Yongxin Ni, <strong>Youhua Li†<\/strong>/);
    const smktStart = reviewMarkup.indexOf("<h4>SMKT-LLM:");
    const smktEnd = reviewMarkup.indexOf('</li>', smktStart);
    const smktMarkup = reviewMarkup.slice(smktStart, smktEnd);
    assert.match(smktMarkup, /<em>\(Under Review\)<\/em>/);
    assert.doesNotMatch(smktMarkup, /Knowledge-Based Systems/);
    assert.match(smktMarkup, /<strong>Youhua Li†<\/strong>/);
  }
});

test("keeps the POMS, OR and IJOC manuscripts in order", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Under Review</h3>");
    const publishedStart = html.indexOf("<h3>Published / Accepted</h3>");
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const poms = reviewMarkup.indexOf("LLM-Assisted Scheduling Policy Design and Refinement");
    const or = reviewMarkup.indexOf("Principled Inference-Time Scaling");
    const advertising = reviewMarkup.indexOf("Execution Authority in Digital Advertising: Coordinating Autobidding and Campaign Control");
    const mcts = reviewMarkup.indexOf("Deliberation-Gated MCTS");
    assert.ok(poms >= 0 && advertising > poms && or > advertising && mcts > or);
    const schedulingMarkup = reviewMarkup.slice(poms, reviewMarkup.indexOf('</li>', poms));
    assert.match(schedulingMarkup, /Production and Operations Management \(Reject and Resubmit\)/);
    assert.doesNotMatch(reviewMarkup, /Revise &amp; Resubmit/);
    const advertisingMarkup = reviewMarkup.slice(advertising, reviewMarkup.indexOf('</li>', advertising));
    assert.match(advertisingMarkup, /<strong>Youhua Li<\/strong>, Yiqi Sun, Chang Liu, Zuojun \(Max\) Shen, Houmin Yan/);
    assert.match(advertisingMarkup, /Production and Operations Management \(Under Review\)/);
    const orMarkup = reviewMarkup.slice(or, reviewMarkup.indexOf('</li>', or));
    assert.match(orMarkup, /Yiqi Sun\*, <strong>Youhua Li\*<\/strong>, Zuojun \(Max\) Shen, Houmin Yan/);
    assert.match(reviewMarkup, /researchgate\.net\/publication\/411058050_LLM-Assisted_Scheduling_Policy_Design_and_Refinement/);
    assert.match(reviewMarkup, /<strong>Youhua Li†<\/strong>, Yongxin Ni†/);
    assert.doesNotMatch(reviewMarkup, /Youhua Li, et al\./);
  }
});

test("marks Youhua Li and Yongxin Ni as co-corresponding authors on EVE-Bench", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const reviewStart = html.indexOf("<h3>Under Review</h3>");
    const publishedStart = html.indexOf("<h3>Published / Accepted</h3>");
    const reviewMarkup = html.slice(reviewStart, publishedStart);
    const start = reviewMarkup.indexOf("<h4>EVE-Bench:");
    assert.ok(start >= 0);
    const paperMarkup = reviewMarkup.slice(start, reviewMarkup.indexOf('</li>', start));
    assert.match(paperMarkup, /<strong>Youhua Li†<\/strong>, Yongxin Ni†/);
  }
});

test("places education before news and removes working papers", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    assert.ok(html.indexOf('id="education"') < html.indexOf('id="news"'));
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
  assert.equal((html.match(/class="paper-item"/g) ?? []).length, 40);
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
    for (const name of ["GeneQuant", "Eupalo", "GoEO", "Decilix"]) assert.ok(page.includes(name));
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


test("pins only UTD24 manuscripts first and preserves the remaining submissions", async () => {
  for (const file of [root, english]) {
    const html = await readFile(file, "utf8");
    const review = html.slice(html.indexOf("<h3>Under Review</h3>"), html.indexOf("<h3>Published / Accepted</h3>"));
    const items = review.match(/<li class="paper-item"[\s\S]*?<\/li>/g) ?? [];
    assert.equal(items.length, 16);
    assert.ok(items[0].includes("Compiling Operational Knowledge for Dynamic Assortment: LLM-Guided Policy Learning under Resource Constraints"));
    assert.ok(items[0].includes("<strong>Youhua Li</strong>, Xinyu Fang, Yiqi Sun, Houmin Yan, Zuo-Jun Max Shen"));
    assert.ok(items[0].includes("Management Science (Under Review)"));
    assert.match(items[0], /2026/);
    for (const item of items.slice(0, 5)) assert.match(item, />UTD24</);
    for (const item of items.slice(5)) assert.doesNotMatch(item, />UTD24</);
    assert.doesNotMatch(review, /TPAMI|Pattern Analysis and Machine Intelligence/);
    for (const title of [
      "QCT: A Calibrated Risk Interface for Fully Invested Portfolio Allocation",
      "LLM-Assisted Scheduling Policy Design and Refinement: Evidence Across Queueing Networks, Job-Shop Scheduling, and Ride-Hailing Dispatch",
      "Execution Authority in Digital Advertising: Coordinating Autobidding and Campaign Control",
      "Principled Inference-Time Scaling: A Unified Framework for LLM-Based Optimization Modeling",
      "Deliberation-Gated MCTS: A Hybrid Reasoning Algorithm for Automated Optimization Modeling",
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
      assert.equal(items.filter((item) => item.includes(title)).length, 1, title);
    }
  }
});
