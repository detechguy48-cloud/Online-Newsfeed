import { Article, Category } from '../types/news';

const MOCK_AUTHORS = [
{ id: 'a1', name: 'Sarah Jenkins', role: 'Senior Editor' },
{ id: 'a2', name: 'David Chen', role: 'Tech Correspondent' },
{ id: 'a3', name: 'Elena Rodriguez', role: 'Global Affairs' },
{ id: 'a4', name: 'Marcus Thompson', role: 'Politics Editor' },
{ id: 'a5', name: 'Priya Patel', role: 'Health & Science' },
{ id: 'a6', name: 'James Okonkwo', role: 'Culture Critic' },
{ id: 'a7', name: 'Amelia Hart', role: 'Markets Reporter' }];


const a = MOCK_AUTHORS;

const MOCK_ARTICLES: Article[] = [
{
  id: '1',
  title: 'Global Markets Rally as Tech Sector Shows Unexpected Q3 Growth',
  summary:
  'Major indices hit record highs following a surge in semiconductor and AI-related stocks, defying earlier economic slowdown predictions.',
  content:
  'Markets across Asia, Europe, and the Americas closed at record levels Tuesday as investor confidence in the technology sector reached its highest point in two years.',
  category: 'Business',
  author: a[0],
  publishedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  isBreaking: true,
  isFeatured: true,
  tags: ['Markets', 'Technology', 'Economy']
},
{
  id: '2',
  title:
  'New Quantum Computing Breakthrough Promises Million-Fold Speed Increase',
  summary:
  'Researchers at MIT have successfully stabilized quantum qubits at room temperature, potentially revolutionizing computing architecture.',
  content:
  'In a discovery that could redefine the boundaries of computational science, MIT researchers announced room-temperature qubit stabilization.',
  category: 'Technology',
  author: a[1],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 8,
  isFeatured: true,
  tags: ['Quantum', 'Innovation', 'Science']
},
{
  id: '3',
  title: 'Historic Climate Accord Reached in Geneva Summit',
  summary:
  '195 nations agree to binding emission reduction targets in an unprecedented display of global cooperation.',
  content:
  'The Geneva Summit closed with all 195 participating nations signing binding emission reduction commitments.',
  category: 'World',
  author: a[2],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  isBreaking: true,
  isFeatured: true,
  tags: ['Climate', 'Politics', 'Environment']
},
{
  id: '4',
  title: 'The Future of Remote Work: Hybrid Models Become the New Standard',
  summary:
  'A comprehensive study shows 85% of Fortune 500 companies have permanently adopted hybrid work structures.',
  content:
  'A landmark Harvard Business School study finds hybrid work has cemented itself as the dominant model.',
  category: 'Business',
  author: a[0],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 4,
  tags: ['Workplace', 'Corporate', 'Trends']
},
{
  id: '5',
  title: "Breakthrough in Alzheimer's Research Shows Promise in Early Trials",
  summary:
  'A novel therapeutic approach targeting protein accumulation has shown significant cognitive retention in phase 2 trials.',
  content:
  'Phase 2 clinical trials of a new therapeutic class have produced statistically significant cognitive retention.',
  category: 'Health',
  author: a[4],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 7,
  isFeatured: true,
  tags: ['Medicine', 'Research', 'Health']
},
{
  id: '6',
  title: 'Next-Gen Electric Vehicles to Achieve 1000-Mile Range',
  summary:
  'Solid-state battery advancements are set to eliminate range anxiety entirely by 2027.',
  content:
  'Solid-state batteries entering pilot production lines this year promise unprecedented EV range.',
  category: 'Technology',
  author: a[1],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1593941707882-a5bba14938cb?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['EV', 'Automotive', 'Green Tech']
},
{
  id: '7',
  title:
  'Senate Passes Sweeping Infrastructure Reform Bill in Bipartisan Vote',
  summary:
  'The $1.2 trillion package targets aging bridges, broadband access, and clean energy grids across all 50 states.',
  content:
  'In a rare moment of bipartisan agreement, the Senate passed the most ambitious infrastructure bill in decades.',
  category: 'Politics',
  author: a[3],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  tags: ['Senate', 'Infrastructure', 'Policy']
},
{
  id: '8',
  title: 'Streaming Wars Enter New Phase as Studios Consolidate Platforms',
  summary:
  'The entertainment industry is undergoing a structural shift as smaller services merge or shut down entirely.',
  content:
  'Three major mergers announced this quarter signal a new chapter in the streaming landscape.',
  category: 'Entertainment',
  author: a[5],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Streaming', 'Media', 'Entertainment']
},
{
  id: '9',
  title:
  'Artificial Intelligence Now Detects Cancer Earlier Than Specialists',
  summary:
  'A diagnostic AI deployed across 40 hospitals identified early-stage cancers an average of 14 months sooner.',
  content:
  'Deployed AI diagnostic systems are outperforming radiologists in early cancer detection studies.',
  category: 'Health',
  author: a[4],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  tags: ['AI', 'Medicine', 'Diagnostics']
},
{
  id: '10',
  title: 'Tokyo Becomes First City to Run Entirely on Renewable Energy',
  summary:
  'A decade-long municipal initiative has reached its goal three years ahead of schedule.',
  content:
  'Tokyo officially completed its transition to 100% renewable energy this week.',
  category: 'World',
  author: a[2],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Tokyo', 'Renewable', 'Cities']
},
{
  id: '11',
  title: 'Federal Reserve Signals Patience on Interest Rate Adjustments',
  summary:
  'Chair statement emphasizes data dependency as inflation cools faster than projected.',
  content:
  'The Federal Reserve communicated a measured stance on rate adjustments at its latest meeting.',
  category: 'Business',
  author: a[6],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 9).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 4,
  tags: ['Fed', 'Inflation', 'Economy']
},
{
  id: '12',
  title: 'Mars Sample Return Mission Successfully Launches',
  summary:
  'NASA and ESA collaboration begins the first round-trip mission to retrieve material from another planet.',
  content:
  'The historic Mars Sample Return mission lifted off from Cape Canaveral early this morning.',
  category: 'Technology',
  author: a[1],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 7,
  isFeatured: true,
  tags: ['Space', 'NASA', 'Mars']
},
{
  id: '13',
  title: 'Olympic Committee Announces Three Finalist Cities for 2036 Games',
  summary:
  'Sustainability and existing infrastructure played key roles in the shortlist decision.',
  content:
  'The IOC has narrowed the field to three contender cities for the 2036 Summer Olympics.',
  category: 'Entertainment',
  author: a[5],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 4,
  tags: ['Olympics', 'Sports', 'Cities']
},
{
  id: '14',
  title: 'Mediterranean Diet Linked to 30% Reduction in Cardiovascular Risk',
  summary:
  'A 20-year longitudinal study confirms the heart-protective benefits across diverse populations.',
  content:
  "New research published in The Lancet provides the strongest evidence yet of the diet's benefits.",
  category: 'Health',
  author: a[4],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Nutrition', 'Heart Health', 'Research']
},
{
  id: '15',
  title: 'European Union Unveils Digital Identity Framework',
  summary:
  'Citizens across member states will soon have access to a unified digital ID by 2027.',
  content:
  'The EU Commission released the technical specifications for its long-anticipated digital identity wallet.',
  category: 'Politics',
  author: a[3],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 16).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  tags: ['EU', 'Digital', 'Privacy']
},
{
  id: '16',
  title: 'Critically Acclaimed Director Premieres Final Film at Cannes',
  summary:
  'A career-defining work explores themes of memory, exile, and reconciliation.',
  content:
  "The auteur's final film received a 12-minute standing ovation at its Cannes premiere.",
  category: 'Entertainment',
  author: a[5],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Cannes', 'Film', 'Cinema']
},
{
  id: '17',
  title: 'Coral Reef Restoration Project Shows Remarkable Recovery Rates',
  summary:
  'Heat-resistant coral strains are repopulating bleached areas at four times the natural rate.',
  content:
  'Marine biologists report unprecedented success with their lab-engineered coral restoration program.',
  category: 'World',
  author: a[2],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  tags: ['Ocean', 'Climate', 'Conservation']
},
{
  id: '18',
  title: 'Tech Giants Face New Antitrust Challenges in EU Court',
  summary:
  'Landmark cases could reshape how dominant platforms operate across European markets.',
  content:
  "Three major antitrust cases against leading tech platforms entered the EU's highest court this week.",
  category: 'Politics',
  author: a[3],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 11).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 7,
  tags: ['Antitrust', 'EU', 'Big Tech']
},
{
  id: '19',
  title: 'Vintage Vinyl Sales Hit 30-Year High as Analog Revival Continues',
  summary:
  'Physical music sales eclipse digital downloads for the first time since 2007.',
  content:
  'The vinyl renaissance shows no signs of slowing as global sales reach historic highs.',
  category: 'Entertainment',
  author: a[5],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1513883049090-d0b7439799bf?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 4,
  tags: ['Music', 'Vinyl', 'Culture']
},
{
  id: '20',
  title: 'Cybersecurity Firms Report Surge in AI-Generated Phishing Attacks',
  summary:
  'Sophisticated language models are being weaponized for highly targeted social engineering.',
  content:
  'Security researchers warn of a new wave of AI-augmented phishing campaigns.',
  category: 'Technology',
  author: a[1],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  tags: ['Cybersecurity', 'AI', 'Phishing']
},
{
  id: '21',
  title: 'World Bank Launches $50B Fund for Emerging Market Resilience',
  summary:
  'New initiative targets infrastructure, education, and climate adaptation in developing economies.',
  content:
  'The World Bank announced its largest single fund commitment in over a decade.',
  category: 'World',
  author: a[2],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['World Bank', 'Development', 'Finance']
},
{
  id: '22',
  title:
  'Personalized Medicine Reaches Tipping Point with Genomic Sequencing',
  summary:
  'Costs have dropped enough that targeted therapies are now standard care for many conditions.',
  content:
  'Whole-genome sequencing under $100 is unlocking truly personalized treatment protocols.',
  category: 'Health',
  author: a[4],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 7,
  tags: ['Genomics', 'Medicine', 'Innovation']
},
{
  id: '23',
  title: 'Independent Cinema Chains See Resurgence in Mid-Sized Cities',
  summary:
  'Boutique theaters offering curated programming and premium experiences are thriving.',
  content:
  'A new generation of independent cinemas is redefining the moviegoing experience.',
  category: 'Entertainment',
  author: a[5],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Cinema', 'Culture', 'Business']
},
{
  id: '24',
  title: 'Cryptocurrency Regulations Clarified in Major Policy Address',
  summary:
  'Treasury Department outlines comprehensive framework for digital asset oversight.',
  content:
  'After years of regulatory ambiguity, the Treasury issued comprehensive crypto guidance today.',
  category: 'Business',
  author: a[6],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 13).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1518544866330-95a2bec01dac?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 6,
  tags: ['Crypto', 'Regulation', 'Treasury']
},
{
  id: '25',
  title: 'Vertical Farming Reaches Cost Parity with Traditional Agriculture',
  summary:
  'Indoor farms producing leafy greens now match outdoor pricing while using 95% less water.',
  content:
  'A milestone moment for vertical agriculture as economics align with conventional farming.',
  category: 'Technology',
  author: a[1],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Agriculture', 'Sustainability', 'Tech']
},
{
  id: '26',
  title: 'Global Tourism Industry Embraces Sustainability Standards',
  summary:
  'New certification system ranks destinations on environmental and community impact.',
  content:
  'Major travel platforms have unified behind a comprehensive sustainability rating system.',
  category: 'World',
  author: a[2],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 44).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 4,
  tags: ['Travel', 'Sustainability', 'Tourism']
},
{
  id: '27',
  title: 'Mental Health Platforms See 200% Growth Among Gen Z Users',
  summary:
  'Digital therapy and wellness apps become primary mental health resource for younger generations.',
  content:
  'A generational shift in mental health care is reshaping the digital wellness industry.',
  category: 'Health',
  author: a[4],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 17).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 5,
  tags: ['Mental Health', 'Wellness', 'Gen Z']
},
{
  id: '28',
  title: 'Local Election Turnout Reaches Record Highs Across the Nation',
  summary:
  'Civic engagement surges as voters respond to high-stakes municipal races.',
  content:
  'Municipal elections drew unprecedented voter participation in cities across the country.',
  category: 'Politics',
  author: a[3],
  publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 21).toISOString(),
  imageUrl:
  'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1600',
  readTimeMinutes: 4,
  tags: ['Elections', 'Civic', 'Local']
}];


const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const newsService = {
  async getTopHeadlines(): Promise<Article[]> {
    await delay(500 + Math.random() * 300);
    return MOCK_ARTICLES.filter((a) => a.isFeatured || a.isBreaking);
  },

  async getBreakingNews(): Promise<Article[]> {
    await delay(300);
    return MOCK_ARTICLES.filter((a) => a.isBreaking);
  },

  async getLatestNews(limit: number = 10): Promise<Article[]> {
    await delay(500);
    return [...MOCK_ARTICLES].
    sort(
      (x, y) =>
      new Date(y.publishedAt).getTime() - new Date(x.publishedAt).getTime()
    ).
    slice(0, limit);
  },

  async getByCategory(category: Category): Promise<Article[]> {
    await delay(600);
    return MOCK_ARTICLES.filter((a) => a.category === category);
  },

  async getArticleById(id: string): Promise<Article | null> {
    await delay(400);
    return MOCK_ARTICLES.find((a) => a.id === id) || null;
  },

  async getTrending(limit: number = 5): Promise<Article[]> {
    await delay(400);
    // Simulate trending = mix of recent + featured
    return [...MOCK_ARTICLES].sort(() => Math.random() - 0.5).slice(0, limit);
  },

  async getEditorsPicks(limit: number = 6): Promise<Article[]> {
    await delay(500);
    return MOCK_ARTICLES.filter((a) => a.isFeatured).slice(0, limit);
  },

  async getRelated(articleId: string, limit: number = 3): Promise<Article[]> {
    await delay(400);
    const current = MOCK_ARTICLES.find((a) => a.id === articleId);
    if (!current) return [];
    return MOCK_ARTICLES.filter(
      (a) => a.id !== articleId && a.category === current.category
    ).slice(0, limit);
  },

  async searchArticles(query: string): Promise<Article[]> {
    await delay(400);
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return MOCK_ARTICLES.filter(
      (a) =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
};