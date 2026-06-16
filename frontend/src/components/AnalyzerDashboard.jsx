import { useState } from 'react';
import { 
  Box, Container, Typography, TextField, Button, Card, CardContent, 
  Alert, Skeleton, Chip, Paper, CircularProgress, LinearProgress,
  Fade, Collapse, Stack
} from '@mui/material';
import { 
  Search as SearchIcon, 
  Speed as SpeedIcon, 
  Assessment as AssessmentIcon,
  CheckCircle as CheckIcon,
  ErrorOutlined as ErrorIcon,
  InfoOutlined as InfoIcon,
  Language as LanguageIcon,
  Dns as DnsIcon,
  ShieldOutlined as ShieldIcon
} from '@mui/icons-material';
import { analyzeWebsite, discoverSubdomains } from '../services/api';

const ScoreRing = ({ score, loading, size = 70 }) => {
  const safeScore = Number.isFinite(score) ? score : 0;
  let color = "success";
  if (safeScore < 50) color = "error";
  else if (safeScore < 90) color = "warning";

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      {loading ? (
        <CircularProgress size={size} thickness={4} sx={{ color: '#e2e8f0' }} />
      ) : (
        <>
          <CircularProgress 
            variant="determinate" 
            value={100} 
            size={size} 
            thickness={5} 
            sx={{ color: '#f1f5f9', position: 'absolute' }} 
          />
          <CircularProgress 
            variant="determinate" 
            value={safeScore} 
            color={color}
            size={size} 
            thickness={5} 
          />
          <Box
            sx={{
              top: 0, left: 0, bottom: 0, right: 0,
              position: 'absolute', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Typography variant="h6" component="div" fontWeight="bold" color={`${color}.main`}>
              {safeScore}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
};

const MetricRow = ({ label, value, loading, description }) => (
  <Box className="hover-lift" sx={{ py: 2, px: 2, mb: 1.25, borderRadius: 2, bgcolor: '#ffffff', border: '1px solid rgba(226, 232, 240, 0.9)' }}>
    <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
      <Box>
        <Typography variant="body1" fontWeight={600} color="text.primary">{label}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </Box>
      <Box sx={{ textAlign: { xs: 'left', sm: 'right' }, flex: '0 0 auto' }}>
        {loading ? (
          <Skeleton width={80} sx={{ display: 'inline-block' }} />
        ) : (
          <Typography variant="h6" fontWeight="bold" color="primary.main">{value}</Typography>
        )}
      </Box>
    </Box>
  </Box>
);

const ToggleHeaderCard = ({ title, description, icon, active, onClick, badgeCount, accent, detail }) => (
  <Card 
    onClick={onClick}
    onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onClick();
      }
    }}
    role="button"
    tabIndex={0}
    aria-pressed={active}
    sx={{ 
      position: 'relative',
      overflow: 'hidden',
      cursor: 'pointer', 
      border: active ? '1px solid transparent' : '1px solid rgba(148, 163, 184, 0.24)',
      background: active ? `linear-gradient(#ffffff, #ffffff) padding-box, ${accent} border-box` : '#ffffff',
      transition: 'transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease',
      transform: active ? 'translateY(-3px)' : 'none',
      boxShadow: active ? '0 24px 48px -34px rgba(79, 70, 229, 0.72)' : '0 14px 34px -32px rgba(15, 23, 42, 0.5)',
      height: '100%',
      outline: 'none',
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: '0 0 auto 0',
        height: 4,
        background: active ? accent : 'transparent',
        transition: 'background 220ms ease',
      },
      '&:hover': {
        transform: 'translateY(-3px)',
        boxShadow: '0 24px 48px -34px rgba(15, 23, 42, 0.55)',
        borderColor: 'rgba(79, 70, 229, 0.34)',
      },
      '&:focus-visible': {
        boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.18), 0 24px 48px -34px rgba(79, 70, 229, 0.72)',
      }
    }}
  >
    <CardContent sx={{ p: { xs: 2.25, sm: 3 }, '&:last-child': { pb: { xs: 2.25, sm: 3 } } }}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box 
          sx={{ 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 54, height: 54, borderRadius: 2, mr: 2,
            background: active ? accent : '#f1f5f9',
            color: active ? '#ffffff' : 'text.secondary',
            boxShadow: active ? '0 16px 28px -20px rgba(79, 70, 229, 0.95)' : 'none',
            transition: 'background 220ms ease, color 220ms ease, box-shadow 220ms ease'
          }}
        >
          {icon}
        </Box>
        <Box sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="h6" color={active ? 'primary.main' : 'text.primary'} fontWeight={700}>
              {title}
            </Typography>
            {badgeCount !== undefined && badgeCount !== null && (
              <Chip label={badgeCount} size="small" color={active ? "primary" : "default"} sx={{ fontWeight: 700, height: 24 }} />
            )}
          </Box>
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        </Box>
      </Box>
      <Collapse in={active} timeout={260}>
        <Box sx={{ mt: 2.25, pt: 2, borderTop: '1px solid rgba(226, 232, 240, 0.9)' }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
            {detail}
          </Typography>
        </Box>
      </Collapse>
    </CardContent>
  </Card>
);

const SectionTitle = ({ icon, title, eyebrow, color = 'primary.dark' }) => (
  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 3 }}>
    <Box sx={{ display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: 2, bgcolor: 'rgba(79, 70, 229, 0.08)', color }}>
      {icon}
    </Box>
    <Box>
      {eyebrow && (
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h5" sx={{ color, fontWeight: 700 }}>
        {title}
      </Typography>
    </Box>
  </Stack>
);

const InsightCard = ({ children, tone = 'info' }) => {
  const toneMap = {
    info: { bg: '#f0f9ff', border: '#0284c7', text: '#075985' },
    warning: { bg: '#fffbeb', border: '#d97706', text: '#92400e' },
    success: { bg: '#ecfdf5', border: '#059669', text: '#065f46' },
  };
  const current = toneMap[tone];

  return (
    <Box className="hover-lift" sx={{ mb: 2, p: 2.5, bgcolor: current.bg, borderRadius: 2, border: '1px solid rgba(255,255,255,0.7)', borderLeft: `4px solid ${current.border}`, color: current.text }}>
      {children}
    </Box>
  );
};

export default function AnalyzerDashboard() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState(null);
  const [reconData, setReconData] = useState(null);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState('performance'); // 'performance' | 'subdomains'
  const hasSearched = !!data || !!reconData || loading;

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url) return;
    
    setLoading(true);
    setError('');
    setData(null);
    setReconData(null);
    setActiveTab('performance');

    try {
      const [perfResult, reconResult] = await Promise.allSettled([
        analyzeWebsite(url),
        discoverSubdomains(url)
      ]);

      if (perfResult.status === 'fulfilled') {
        setData(perfResult.value);
      } else {
        throw new Error(perfResult.reason?.response?.data?.error || 'Performance analysis failed.');
      }

      if (reconResult.status === 'fulfilled') {
        setReconData(reconResult.value);
      } else {
        console.error('Recon failed:', reconResult.reason);
      }

    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: 'calc(100vh - 200px)', py: hasSearched ? { xs: 3, md: 4 } : { xs: 4, md: 7 } }}>
      <Container maxWidth={false} sx={{ width: '100%', maxWidth: '1680px', px: { xs: 2, sm: 3, lg: 5 } }}>
        
        {/* Landing Page Hero Section */}
        <Box sx={{ 
          mb: hasSearched ? 4 : 9, 
          mt: hasSearched ? 0 : { xs: 4, md: 7 }, 
          textAlign: 'center',
          transition: 'all 0.5s ease-in-out'
        }}>
          {!hasSearched && (
            <Box className="animate-float" sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', mb: 3, width: 76, height: 76, borderRadius: 3, background: 'linear-gradient(135deg, rgba(37,99,235,0.12), rgba(15,118,110,0.14))', border: '1px solid rgba(79, 70, 229, 0.16)' }}>
              <ShieldIcon sx={{ fontSize: 42, color: 'primary.main' }} />
            </Box>
          )}
          <Typography variant={hasSearched ? "h3" : "h1"} gutterBottom color="text.primary" className="fadeIn" sx={{ fontSize: hasSearched ? { xs: '1.9rem', md: '2.7rem' } : { xs: '2.55rem', md: '4.65rem' }, lineHeight: 1.05 }}>
            Analyze Your <span className="gradient-text">Web Platform</span>
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4, maxWidth: '760px', mx: 'auto', fontSize: hasSearched ? '1rem' : '1.08rem', lineHeight: 1.7 }}>
            Enter a domain or web page URL to run a comprehensive performance audit and discover active subdomains using Certificate Transparency.
          </Typography>

          <Paper 
            elevation={0} 
            sx={{ 
              p: { xs: 1, sm: 1.5 }, 
              borderRadius: 2, 
              bgcolor: '#ffffff', 
              maxWidth: hasSearched ? '920px' : '820px', 
              mx: 'auto',
              border: '1px solid',
              borderColor: 'rgba(79, 70, 229, 0.18)',
              boxShadow: '0 28px 54px -34px rgba(15, 23, 42, 0.55)'
            }}
          >
            <form onSubmit={handleAnalyze}>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={loading}
                  required
                  type="url"
                  InputProps={{
                    sx: { border: 'none', '& fieldset': { border: 'none' }, bgcolor: '#f8fafc', borderRadius: 2, minHeight: 56 }
                  }}
                  sx={{ flexGrow: 1 }}
                />
                <Button
                  variant="contained"
                  size="large"
                  type="submit"
                  disabled={loading || !url}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SearchIcon />}
                  sx={{ px: 4, py: 1.75, borderRadius: 2, minWidth: { xs: '100%', sm: 160 } }}
                >
                  {loading ? 'Analyzing...' : 'Analyze'}
                </Button>
              </Box>
            </form>
            {loading && <LinearProgress sx={{ mt: 1.5, borderRadius: 1, height: 6 }} />}
          </Paper>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* Dashboard View */}
        <Collapse in={hasSearched}>
          <Box>
            
            {/* Card-Based Toggle Header array */}
            <Box sx={{ mb: 4, p: { xs: 1.25, sm: 1.5 }, borderRadius: 2, bgcolor: 'rgba(255, 255, 255, 0.72)', border: '1px solid rgba(148, 163, 184, 0.18)', boxShadow: '0 22px 48px -42px rgba(15, 23, 42, 0.6)' }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
                <Box>
                  <ToggleHeaderCard 
                    title="Performance Metrics" 
                    description="Core Web Vitals, Scores, and Lighthouse Diagnostics"
                    icon={<AssessmentIcon fontSize="large" />}
                    active={activeTab === 'performance'}
                    onClick={() => setActiveTab('performance')}
                    accent="linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)"
                    detail={loading ? 'Audit running' : 'Lighthouse signal view'}
                  />
                </Box>
                <Box>
                  <ToggleHeaderCard 
                    title="Subdomain Recon" 
                    description="Discovered endpoints via Certificate Transparency logs"
                    icon={<DnsIcon fontSize="large" />}
                    active={activeTab === 'subdomains'}
                    onClick={() => setActiveTab('subdomains')}
                    badgeCount={reconData?.count}
                    accent="linear-gradient(135deg, #0f766e 0%, #0284c7 100%)"
                    detail={loading ? 'Discovery running' : 'Certificate transparency results'}
                  />
                </Box>
              </Box>
            </Box>

            {/* Main Content Area with Fade transition */}
            <Box sx={{ minHeight: 400 }}>
              
              {/* Performance View */}
              {activeTab === 'performance' && (
                <Fade in={activeTab === 'performance'} timeout={500}>
                  <Box sx={{ display: 'grid', gap: 3 }}>
                    <Card className="hover-lift" sx={{ bgcolor: '#ffffff' }}>
                      <CardContent sx={{ p: { xs: 3, lg: 4 } }}>
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', xl: '330px minmax(0, 1fr)' }, gap: { xs: 3, lg: 4 }, alignItems: 'center' }}>
                          <SectionTitle icon={<SpeedIcon />} title="Overall Performance" eyebrow="Lighthouse scores" />
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: { xs: 2.5, md: 3.5 } }}>
                            {[
                              { key: 'performance', label: 'Performance' },
                              { key: 'accessibility', label: 'Accessibility' },
                              { key: 'bestPractices', label: 'Best Practices' },
                              { key: 'seo', label: 'SEO' }
                            ].map((item) => (
                              <Box key={item.key} sx={{ textAlign: 'center', py: 2.5, px: 2, borderRadius: 2, bgcolor: '#f8fafc', border: '1px solid rgba(226, 232, 240, 0.95)' }}>
                                <ScoreRing score={data?.scores?.[item.key]} loading={loading} size={88} />
                                <Typography variant="subtitle2" sx={{ mt: 1.5, color: 'text.secondary', fontWeight: 700 }}>
                                  {item.label}
                                </Typography>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>

                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', xl: 'minmax(460px, 0.95fr) minmax(0, 1.05fr)' }, gap: 3, alignItems: 'start' }}>
                      <Card className="hover-lift">
                        <CardContent sx={{ p: { xs: 3, lg: 4 } }}>
                          <SectionTitle icon={<AssessmentIcon />} title="Core Web Vitals" eyebrow="User experience" />
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))', xl: '1fr' }, gap: 1.25 }}>
                            <MetricRow 
                              label="Largest Contentful Paint (LCP)" 
                              description="Measures loading performance."
                              value={data?.coreWebVitals?.lcp || 'N/A'} 
                              loading={loading} 
                            />
                            <MetricRow 
                              label="Cumulative Layout Shift (CLS)" 
                              description="Measures visual stability."
                              value={data?.coreWebVitals?.cls || 'N/A'} 
                              loading={loading} 
                            />
                            <MetricRow 
                              label="Interaction to Next Paint (INP)" 
                              description="Measures interactive responsiveness."
                              value={data?.coreWebVitals?.inp || 'N/A'} 
                              loading={loading} 
                            />
                            <MetricRow 
                              label="First Contentful Paint (FCP)" 
                              description="Marks the first text or image painted."
                              value={data?.coreWebVitals?.fcp || 'N/A'} 
                              loading={loading} 
                            />
                            <MetricRow 
                              label="Total Blocking Time (TBT)" 
                              description="Time blocked from responding to input."
                              value={data?.coreWebVitals?.tbt || 'N/A'} 
                              loading={loading} 
                            />
                            <MetricRow 
                              label="Speed Index" 
                              description="How quickly page contents populate."
                              value={data?.coreWebVitals?.speedIndex || 'N/A'} 
                              loading={loading} 
                            />
                          </Box>
                        </CardContent>
                      </Card>

                      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, minmax(0, 1fr))', xl: '1fr' }, gap: 3 }}>
                        <Card className="hover-lift">
                          <CardContent sx={{ p: { xs: 3, lg: 4 } }}>
                            <SectionTitle icon={<InfoIcon />} title="Performance Opportunities" eyebrow="Optimization queue" color="warning.dark" />
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                              These suggestions can help your page load faster. They don't directly affect the Performance score.
                            </Typography>
                            
                            {loading ? (
                              Array.from(new Array(3)).map((_, i) => <Skeleton key={i} height={80} sx={{ mb: 2, borderRadius: 2 }} />)
                            ) : data?.opportunities?.length > 0 ? (
                              data.opportunities.map((opp) => (
                                <InsightCard key={opp.id} tone="warning">
                                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={2} mb={1}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#92400e' }}>{opp.title}</Typography>
                                    <Chip label={`Save ${opp.savings}`} size="small" sx={{ bgcolor: '#f59e0b', color: '#fff', fontWeight: 'bold', flex: '0 0 auto' }} />
                                  </Box>
                                  <Typography variant="body2" color="#b45309">{opp.description}</Typography>
                                </InsightCard>
                              ))
                            ) : (
                              <InsightCard tone="success">
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                  <CheckIcon sx={{ color: '#10b981', fontSize: 28 }} />
                                  <Typography variant="body1" fontWeight={500} color="#065f46">No significant opportunities found. Great job!</Typography>
                                </Box>
                              </InsightCard>
                            )}
                          </CardContent>
                        </Card>

                        <Card className="hover-lift">
                          <CardContent sx={{ p: { xs: 3, lg: 4 } }}>
                            <SectionTitle icon={<ErrorIcon />} title="System Diagnostics" eyebrow="Technical insights" color="info.dark" />
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                              Additional technical insights regarding the performance of your application.
                            </Typography>

                            {loading ? (
                              Array.from(new Array(3)).map((_, i) => <Skeleton key={i} height={80} sx={{ mb: 2, borderRadius: 2 }} />)
                            ) : data?.diagnostics?.length > 0 ? (
                              data.diagnostics.slice(0, 5).map((diag) => (
                                <InsightCard key={diag.id} tone="info">
                                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={2} mb={1}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0369a1' }}>{diag.title}</Typography>
                                    {diag.displayValue && <Chip label={diag.displayValue} size="small" sx={{ bgcolor: '#0ea5e9', color: '#fff', fontWeight: 'bold', flex: '0 0 auto' }} />}
                                  </Box>
                                  <Typography variant="body2" color="#075985">{diag.description}</Typography>
                                </InsightCard>
                              ))
                            ) : (
                              <Typography variant="body1" color="text.secondary" fontStyle="italic">No specific diagnostics to display.</Typography>
                            )}
                          </CardContent>
                        </Card>
                      </Box>
                    </Box>
                  </Box>
                </Fade>
              )}

              {/* Subdomains View */}
              {activeTab === 'subdomains' && (
                <Fade in={activeTab === 'subdomains'} timeout={500}>
                  <Box>
                    <Card className="hover-lift">
                      <CardContent sx={{ p: 4 }}>
                        <SectionTitle icon={<LanguageIcon />} title="Discovered Subdomains" eyebrow="Reconnaissance" />
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.1rem' }}>
                          Retrieved <strong style={{ color: '#4f46e5' }}>{reconData?.count || 0}</strong> endpoints via Certificate Transparency logs (crt.sh).
                        </Typography>

                        {loading ? (
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))', xl: 'repeat(5, minmax(0, 1fr))' }, gap: 2 }}>
                            {Array.from(new Array(12)).map((_, i) => (
                              <Box key={i}>
                                <Skeleton height={50} sx={{ borderRadius: 2 }} />
                              </Box>
                            ))}
                          </Box>
                        ) : reconData?.subdomains?.length > 0 ? (
                          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))', xl: 'repeat(5, minmax(0, 1fr))' }, gap: 2 }}>
                            {reconData.subdomains.map((sub, index) => (
                              <Box key={index}>
                                <Box className="hover-lift" sx={{ 
                                  p: 2, 
                                  bgcolor: '#f8fafc',
                                  border: '1px solid rgba(226, 232, 240, 0.95)', 
                                  borderRadius: 2,
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1.5,
                                  wordBreak: 'break-all',
                                  height: '100%',
                                  transition: 'transform 180ms ease, border-color 180ms ease, background 180ms ease',
                                  '&:hover': {
                                    bgcolor: '#ffffff',
                                    borderColor: 'rgba(15, 118, 110, 0.28)'
                                  }
                                }}>
                                  <DnsIcon sx={{ color: '#0f766e', fontSize: 24, flex: '0 0 auto' }} />
                                  <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600, color: 'text.primary' }}>
                                    {sub}
                                  </Typography>
                                </Box>
                              </Box>
                            ))}
                          </Box>
                        ) : (
                          <Alert severity="info" sx={{ borderRadius: 2, p: 2, '& .MuiAlert-message': { fontSize: '1.1rem' } }}>
                            No subdomains found for this target or the request timed out.
                          </Alert>
                        )}
                      </CardContent>
                    </Card>
                  </Box>
                </Fade>
              )}

            </Box>
          </Box>
        </Collapse>

      </Container>
    </Box>
  );
}
