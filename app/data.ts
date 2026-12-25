export type Paper = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  href?: string;
  tag?: string;
};

export const businessJournals: (Paper & { tag: "UTD24" })[] = [
  {
    title:
      "Compiling Operational Knowledge for Dynamic Assortment: LLM-Guided Policy Learning under Resource Constraints",
    authors: "Youhua Li, Xinyu Fang, Yiqi Sun, Houmin Yan, Zuo-Jun Max Shen",
    venue: "Management Science (Under Review)",
    year: "2026",
    href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7803638",
    tag: "UTD24",
  },
  {
    title:
      "LLM-Assisted Scheduling Policy Design and Refinement: Evidence Across Queueing Networks, Job-Shop Scheduling, and Ride-Hailing Dispatch",
    authors:
      "Youhua Li, Sibo Xu, Yiqi Sun, Pengfei Guo, Zuojun (Max) Shen, Houmin Yan",
    venue: "Production and Operations Management (Reject and Resubmit)",
    year: "2026",
    href:
      "https://www.researchgate.net/publication/411058050_LLM-Assisted_Scheduling_Policy_Design_and_Refinement_Evidence_Across_Queueing_Networks_Job-Shop_Scheduling_and_Ride-Hailing_Dispatch",
    tag: "UTD24",
  },
  {
    title:
      "Execution Authority in Digital Advertising: Coordinating Autobidding and Campaign Control",
    authors:
      "Youhua Li, Yiqi Sun, Chang Liu, Zuojun (Max) Shen, Houmin Yan",
    venue: "Production and Operations Management (Under Review)",
    year: "2026",
    href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7551881",
    tag: "UTD24",
  },
  {
    title:
      "Principled Inference-Time Scaling: A Unified Framework for LLM-Based Optimization Modeling",
    authors: "Yiqi Sun*, Youhua Li*, Zuojun (Max) Shen, Houmin Yan",
    venue: "Operations Research (Reject and Resubmit)",
    year: "2026",
    href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6562298",
    tag: "UTD24",
  },
  {
    title: "Deliberation-Gated MCTS: A Hybrid Reasoning Algorithm for Automated Optimization Modeling",
    authors: "Youhua Li, Jiaxin Wang, Yiqi Sun†, Zuojun Max Shen, Houmin Yan",
    venue: "Production and Operations Management (Under Review)",
    year: "2026",
    tag: "UTD24",
  },
];

type AIPaper = Paper & { status: "accepted" | "published" | "preprint" | "submitted" };

const aiPapers: AIPaper[] = [
  {
    title: "OmniFigure: Unifying Representation for Data Visualization",
    authors:
      "Zhihao Xu, Qizhen Lan, Yifan Zhou, Jingkuan Yang, Qiuran Ren, Rongfeng Zheng, Mingyang Yan, Huacan Wang, Jingping Liu, Yongxin Ni, Youhua Li, Ronghao Chen, Zaoqu Liu",
    status: "accepted",
    venue: "ICLR 2027 (Accepted)",
    year: "2026",
    href: "https://openreview.net/forum?id=j4keDnV1cs",
    tag: "Data Visualization",
  },
  {
    title:
      "W3α: A News-to-Alpha Benchmark for Utility-Driven Web3 Recommendation and Trading Backtesting",
    authors:
      "Jining Luan, Hongji Li, Boyi Zhang, Xinyu Fang, Hanwen Du, Ersheng Ni, Hao Zeng, Jiacheng Liu, Yiqi Sun, Yongxin Ni†, Youhua Li†",
    status: "accepted",
    venue: "WSDM 2027 Short Paper (Accepted)",
    year: "2026",
    href: "https://github.com/VecLynxlab/W3-NewsAlpha-page",
    tag: "Web3",
  },
  {
    title:
      "TriConList: Learning Tri-tier Contract Consistency for Full-Stack Repository Generation",
    authors:
      "Xinyu Fang, Xianhao Lin, Wanglong He, Yichen Wu, Hongji Li, Jiacheng Liu, Dexu Yu, Hanwen Du, Sirui Hong, Chenglin Wu, Yongxin Ni†, Youhua Li†",
    status: "accepted",
    venue: "EACL (Accepted)",
    year: "2026",
    tag: "Code Generation",
  },

  {
    title:
      "PhysicsMind: Sim and Real Mechanics Benchmarking for Physical Reasoning and Prediction in Foundational VLMs and World Models",
    authors:
      "Chak-Wing Mak, Guanyu Zhu, Boyi Zhang, Hongji Li, Kevin Zhang, Xiaowei Chi, Yichen Wu, Yangfan He, Chun-Kai Fan, Wentao Lu, Kuangzhi Ge, Xinyu Fang, Hongyang He, Kuan Lu, Li Zhang, Yongxin Ni, Zhanhua Zhang, Youhua Li, Shanghang Zhang†",
    status: "accepted",
    venue: "CoRL 2026 Workshop TAG (Accepted)",
    year: "2026",
    href: "https://openreview.net/forum?id=aJaH4nEfmC",
    tag: "World Models",
  },

  {
    title:
      "Dual-Timescale LLM-Guided Manager-Worker Reinforcement Learning for Ride-Hailing Dispatching and Repositioning",
    authors:
      "Xinyu Fang, Yuting Pang, Yichen Wu, Xiaoxuan Dong, Kong Wang, Tianmin Sun, Hao Zeng, Dexu Yu, Hanwen Du, Youhua Li†",
    status: "accepted",
    venue: "WSDM Findings (Accepted)",
    year: "2026",
    tag: "Mobility",
  },

  {
    title:
      "Latent Reward Steering: An Adaptive Inference-Time Framework that Implicitly Promotes Cognitive Behaviors in Reasoning LLMs",
    authors:
      "Jiakang Li, Guanyu Zhu, Can Jin, Chenxi Huang, Dexu Yu, Ronghao Chen, Yang Zhou, Hongwu Peng, Xuanqi Lan, Dimitris N. Metaxas†, Youhua Li†",
    status: "published",
    venue: "Findings of EMNLP 2026",
    year: "2026",
    href: "https://arxiv.org/abs/2606.00726",
    tag: "Reasoning LLMs",
  },
  {
    title: "Risk-Aware Reranking for Agentic Tool Retrieval",
    authors:
      "Qinfei Li, Xiaoxuan Dong, Jin Zhang, Dexu Yu, Wenhao Deng, Junchen Fu, Youhua Li, Hanwen Du, Chunxiao Li",
    status: "published",
    venue: "CIKM 2026",
    year: "2026",
    tag: "Agentic Tool Retrieval",
  },
  {
    title: "Recommender System as Slow and Fast Thinkers",
    authors:
      "Zichen Yuan, Xiaoxuan Dong, Linkun Dai, Jinwei Yang, Jining Luan, Dexu Yu, Chunxiao Li, Joemon Jose, Youhua Li, Hanwen Du, Junchen Fu",
    status: "published",
    venue: "CIKM 2026",
    year: "2026",
    tag: "Recommender Systems",
  },
  {
    title:
      "ClinSDT: LLM-Encoded Clinical Semantic Guidance for Sepsis Treatment via Decision Transformer",
    authors:
      "Yanyan Wu, Guanyu Zhu, Changbin Zhao, Jin Zhang, Dexu Yu, Tianmin Sun, Jining Luan, Chunxiao Li, Hanwen Du, Youhua Li†",
    status: "published",
    venue: "CIKM 2026",
    year: "2026",
    tag: "Decision Intelligence",
  },
  {
    title: "On the Role of Language Representations in Auto-Bidding: Findings and Implications",
    authors:
      "Guanyu Zhu, Jining Luan, Hanwen Du, Xinyu Fang, Sibo Xu, Ersheng Ni, Hongji Li, Jincheng Fang, Ronghao Chen, Huacan Wang, Xuanqi Lan, Yongxin Ni, Yiqi Sun, Youhua Li†",
    status: "published",
    venue: "CIKM 2026",
    year: "2026",
    href: "https://arxiv.org/abs/2605.05833",
    tag: "Auto-Bidding",
  },
  {
    title:
      "Aligning Human Sense: Calibrated Distributional Reward Learning for Video Generation",
    authors:
      "Nai-Xin Zhai, Weihua Cheng, Chenxi Huang, Yikai Gu, Hanwen Du, Dexu Yu, Junchen Fu, Yingwei Song, Liyuan Lillian Ma, Yangfan He, Yang Ran, Chunxiao Li, Youhua Li†, Yongxin Ni†",
    status: "published",
    venue: "ECCV 2026",
    year: "2026",
    tag: "Video Generation",
  },
  {
    title: "Interpretable Knowledge Tracing via Explicit-Implicit Alignment",
    authors:
      "Ersheng Ni, Jiaxin Wang, Jining Luan, Jiacheng Liu, Shuyan Xiong, Mengmeng Chen, Yongxin Ni, Youhua Li†",
    status: "published",
    venue: "Knowledge-Based Systems",
    year: "2026",
    href: "https://doi.org/10.1016/j.knosys.2026.116071",
    tag: "Knowledge Tracing",
  },
  {
    title:
      "AMBER: Adaptive Meta Balanced Paradigm for Heterogeneous Graph-Based Knowledge Tracing",
    authors:
      "Lifan Sun, Zichen Yuan, Ersheng Ni, Linkun Dai, Hongwei Jiang, Sibo Xu, Mengmeng Chen, Yucen Zhuang, Yongxin Ni, Youhua Li†",
    status: "published",
    venue: "CIKM 2025",
    year: "2025",
    href: "https://dl.acm.org/doi/10.1145/3746252.3761202",
    tag: "Knowledge Tracing",
  },
  {
    title:
      "Frequency-Decoupled Distillation for Efficient Multimodal Recommendation",
    authors:
      "Ziyi Zhuang, Hongji Li, Junchen Fu†, Mengmeng Chen, Joemon M. Jose, Youhua Li, Yongxin Ni",
    status: "published",
    venue: "CIKM 2025",
    year: "2025",
    href: "https://dl.acm.org/doi/10.1145/3746252.3761242",
    tag: "Multimodal Recommendation",
  },
  {
    title:
      "SOLAR: Serendipity Optimized Language Model Aligned for Recommendation",
    authors:
      "Zichen Yuan, Lifan Sun, Yucen Zhuang, Yue Wang, Xinyuan Song, Tianqi Xu, Siyuan Li, Jiaqi Chen, Joemon M. Jose, Youhua Li†, Yongxin Ni†",
    status: "published",
    venue: "Findings of EMNLP 2025",
    year: "2025",
    href: "https://aclanthology.org/2025.findings-emnlp.538/",
    tag: "LLM Recommendation",
  },
  {
    title:
      "Bridging the Gap: Teacher-Assisted Wasserstein Knowledge Distillation for Efficient Multi-Modal Recommendation",
    authors:
      "Ziyi Zhuang, Hanwen Du, Youhua Li, Junchen Fu, Joemon M. Jose, Yongxin Ni†",
    status: "published",
    venue: "WWW 2025",
    year: "2025",
    href: "https://dl.acm.org/doi/10.1145/3696410.3714852",
    tag: "Knowledge Distillation",
  },
  {
    title:
      "Teach Me How to Denoise: A Universal Framework for Denoising Multi-modal Recommender Systems via Guided Calibration",
    authors:
      "Hongji Li, Hanwen Du, Youhua Li, Junchen Fu, Chunxiao Li, Ziyi Zhuang, Jiakang Li, Yongxin Ni†",
    status: "published",
    venue: "WSDM 2025",
    year: "2025",
    href: "https://dl.acm.org/doi/10.1145/3701551.3703507",
    tag: "Multimodal Recommendation",
  },
  {
    title: "Video-Bench: Human-Aligned Video Generation Benchmark",
    authors:
      "Hui Han, Siyuan Li, Jiaqi Chen, Yiwen Yuan, Yuling Wu, Chak Tou Leong, Hanwen Du, Junchen Fu, Youhua Li, Jie Zhang, Chi Zhang, Li-jia Li, Yongxin Ni†",
    status: "published",
    venue: "CVPR 2025",
    year: "2025",
    href: "https://openaccess.thecvf.com/content/CVPR2025/html/Han_Video-Bench_Human-Aligned_Video_Generation_Benchmark_CVPR_2025_paper.html",
    tag: "Video Generation",
  },
  {
    title: "A Content-Driven Micro-Video Recommendation Dataset at Scale",
    authors:
      "Yongxin Ni, Xiangyan Liu, Youhua Li, Junjie Shan, Jiaqi Zhang, Junchen Fu, Yu Cheng, Fajie Yuan†",
    status: "published",
    venue: "CIKM 2025",
    year: "2025",
    href: "https://dl.acm.org/doi/10.1145/3746252.3761655",
    tag: "Dataset",
  },
  {
    title: "NineRec: A Suite of Transfer Learning Datasets for Modality-Based Recommender Systems",
    authors:
      "Jiaqi Zhang, Yu Cheng, Yongxin Ni, Zheng Yuan, Junchen Fu, Youhua Li, Jie Wang, Fajie Yuan†",
    status: "published",
    venue: "IEEE TPAMI",
    year: "2024",
    href: "https://www.computer.org/csdl/journal/tp/2025/07/10461053/1V95GWlxcQM",
    tag: "Dataset",
  },
  {
    title: "Multi-Modality is All You Need for Transferable Recommender Systems",
    authors:
      "Youhua Li, Hanwen Du, Yongxin Ni, Pengpeng Zhao, Qi Guo†, Fajie Yuan†, Xiaofang Zhou",
    status: "published",
    venue: "ICDE 2024",
    year: "2024",
    href: "https://arxiv.org/abs/2312.09602",
    tag: "Transfer Learning",
  },
  {
    title: "Where to Go Next for Recommender Systems? ID- vs. Modality-based Recommender Models Revisited",
    authors:
      "Zheng Yuan, Fajie Yuan, Yu Song, Youhua Li, Junchen Fu, Fei Yang, Yongxin Ni",
    status: "published",
    venue: "SIGIR 2023",
    year: "2023",
    href: "https://dl.acm.org/doi/10.1145/3539618.3591932",
    tag: "Recommender Systems",
  },
  {
    title: "Shape Transformer Nets: Generating Viewpoint-Invariant 3D Shapes from a Single Image",
    authors: "Jinglun Yang*, Youhua Li*, Lu Yang",
    status: "published",
    venue: "Journal of Visual Communication and Image Representation",
    year: "2021",
    href: "https://www.sciencedirect.com/science/article/abs/pii/S1047320321002285",
    tag: "3D Vision",
  },
  {
    title: "VST3D-Net: Video-Based Spatio-Temporal Network for 3D Shape Reconstruction from a Video",
    authors: "Jinglun Yang, Guanglun Zhang, Youhua Li, Lu Yang",
    status: "published",
    venue: "International Conference on 3D Immersion",
    year: "2020",
    href: "https://ieeexplore.ieee.org/document/9376350/",
    tag: "3D Vision",
  },
];

export const publications = aiPapers.filter(
  ({ status }) => status === "accepted" || status === "published",
);
