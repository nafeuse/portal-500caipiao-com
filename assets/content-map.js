// assets/content-map.js

const contentMap = {
  site: "https://portal-500caipiao.com",
  tags: ["500彩票网官方", "彩票资讯", "号码分析", "开奖数据", "玩法指南"],
  sections: [
    {
      id: "lottery-news",
      title: "彩票动态",
      description: "最新开奖公告与行业新闻",
      keywords: ["500彩票网官方公告", "开奖结果", "行业政策"]
    },
    {
      id: "number-analysis",
      title: "号码走势分析",
      description: "基于历史数据的号码冷热分布",
      keywords: ["500彩票网官方走势", "号码频率", "冷热分析"]
    },
    {
      id: "guide-rules",
      title: "玩法与规则",
      description: "各彩种玩法说明与奖金规则",
      keywords: ["500彩票网官方玩法", "规则说明", "奖金结构"]
    }
  ],
  helperFunctions: {
    filterByTag: function(tag) {
      return this.sections.filter(section =>
        section.keywords.some(kw => kw.includes(tag))
      );
    },
    search: function(query) {
      const lowerQuery = query.toLowerCase();
      const result = [];
      this.sections.forEach(section => {
        const matchTitle = section.title.toLowerCase().includes(lowerQuery);
        const matchDesc = section.description.toLowerCase().includes(lowerQuery);
        const matchKeyword = section.keywords.some(kw => kw.toLowerCase().includes(lowerQuery));
        if (matchTitle || matchDesc || matchKeyword) {
          result.push(section);
        }
      });
      return result;
    },
    getAllTags: function() {
      const tagSet = new Set();
      this.sections.forEach(section => {
        section.keywords.forEach(kw => tagSet.add(kw));
      });
      return Array.from(tagSet);
    }
  }
};

// Example usage (uncomment to test):
// console.log(contentMap.helperFunctions.filterByTag("500彩票网官方"));
// console.log(contentMap.helperFunctions.search("开奖"));
// console.log(contentMap.helperFunctions.getAllTags());