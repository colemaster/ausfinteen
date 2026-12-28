import { useState, useMemo } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { STUDENT_DISCOUNTS_AU } from '@/data/teen/discounts';
import type { WebLink } from '@/data/links/types';
import { translink_50c_fares as __lnk_translink_50c_fares, unidays_au as __lnk_unidays_au, qld_playon_sports_vouchers as __lnk_qld_playon_sports_vouchers } from '@/data/links/brisbane-qld';
import { transportnsw_child_youth as __lnk_transportnsw_child_youth, ptv_children_students as __lnk_ptv_children_students, transperth_student_smartrider as __lnk_transperth_student_smartrider, adelaidemetro_fares as __lnk_adelaidemetro_fares, student_edge as __lnk_student_edge, studentbeans_au as __lnk_studentbeans_au, apple_education_store as __lnk_apple_education_store, samsung_education_store as __lnk_samsung_education_store, microsoft_365_education as __lnk_microsoft_365_education, github_student_pack as __lnk_github_student_pack, adobe_creative_cloud_students as __lnk_adobe_creative_cloud_students, autodesk_education_software as __lnk_autodesk_education_software, jetbrains_education_licenses as __lnk_jetbrains_education_licenses, figma_education as __lnk_figma_education, jbhifi_education_byod as __lnk_jbhifi_education_byod, spotify_student_au as __lnk_spotify_student_au, youtube_premium_student_au as __lnk_youtube_premium_student_au, prime_student_au as __lnk_prime_student_au, event_cinemas_cinebuzz_students as __lnk_event_cinemas_cinebuzz_students, hoyts_deals_student_edge as __lnk_hoyts_deals_student_edge, boost_mobile_au as __lnk_boost_mobile_au, everyday_mobile_woolworths as __lnk_everyday_mobile_woolworths, optus_student_hub as __lnk_optus_student_hub, vodafone_student_discount as __lnk_vodafone_student_discount, nsw_active_creative_kids as __lnk_nsw_active_creative_kids, vic_get_active_kids as __lnk_vic_get_active_kids, wa_kidsport_vouchers as __lnk_wa_kidsport_vouchers, sa_sports_vouchers as __lnk_sa_sports_vouchers, tas_ticket_to_play as __lnk_tas_ticket_to_play, nt_sport_voucher_scheme as __lnk_nt_sport_voucher_scheme } from '@/data/links/general';
import { apple_music_student_au as __lnk_apple_music_student_au } from '@/data/links/work-career';
const DISCOUNT_LINKS: Record<string, WebLink> = {
  translink_50c_fares: __lnk_translink_50c_fares,
  transportnsw_child_youth: __lnk_transportnsw_child_youth,
  ptv_children_students: __lnk_ptv_children_students,
  transperth_student_smartrider: __lnk_transperth_student_smartrider,
  adelaidemetro_fares: __lnk_adelaidemetro_fares,
  student_edge: __lnk_student_edge,
  unidays_au: __lnk_unidays_au,
  studentbeans_au: __lnk_studentbeans_au,
  apple_education_store: __lnk_apple_education_store,
  samsung_education_store: __lnk_samsung_education_store,
  microsoft_365_education: __lnk_microsoft_365_education,
  github_student_pack: __lnk_github_student_pack,
  adobe_creative_cloud_students: __lnk_adobe_creative_cloud_students,
  autodesk_education_software: __lnk_autodesk_education_software,
  jetbrains_education_licenses: __lnk_jetbrains_education_licenses,
  figma_education: __lnk_figma_education,
  jbhifi_education_byod: __lnk_jbhifi_education_byod,
  spotify_student_au: __lnk_spotify_student_au,
  apple_music_student_au: __lnk_apple_music_student_au,
  youtube_premium_student_au: __lnk_youtube_premium_student_au,
  prime_student_au: __lnk_prime_student_au,
  event_cinemas_cinebuzz_students: __lnk_event_cinemas_cinebuzz_students,
  hoyts_deals_student_edge: __lnk_hoyts_deals_student_edge,
  boost_mobile_au: __lnk_boost_mobile_au,
  everyday_mobile_woolworths: __lnk_everyday_mobile_woolworths,
  optus_student_hub: __lnk_optus_student_hub,
  vodafone_student_discount: __lnk_vodafone_student_discount,
  qld_playon_sports_vouchers: __lnk_qld_playon_sports_vouchers,
  nsw_active_creative_kids: __lnk_nsw_active_creative_kids,
  vic_get_active_kids: __lnk_vic_get_active_kids,
  wa_kidsport_vouchers: __lnk_wa_kidsport_vouchers,
  sa_sports_vouchers: __lnk_sa_sports_vouchers,
  tas_ticket_to_play: __lnk_tas_ticket_to_play,
  nt_sport_voucher_scheme: __lnk_nt_sport_voucher_scheme,
};
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { Sparkles, CheckCircle2, Circle, Tag, ShoppingBag, Smartphone, Bus, Music, Laptop, Film } from 'lucide-react';

const CATEGORY_ICONS: Record<string, any> = {
  'Transport': Bus,
  'Phone & Internet': Smartphone,
  'Tech & Hardware': Laptop,
  'Music & Streaming': Music,
  'Cinema & Entertainment': Film,
  'Food & Retail': ShoppingBag,
};

export function StudentDiscountOptimizer() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activatedDiscounts, setActivatedDiscounts] = useState<string[]>([
    'translink_50c',
    'sim_only_mvno',
    'spotify_student',
    'student_edge_retail',
  ]);

  const categories = ['all', 'Transport', 'Phone & Internet', 'Tech & Hardware', 'Music & Streaming', 'Cinema & Entertainment', 'Food & Retail'];

  const filteredDiscounts = useMemo(() => {
    if (selectedCategory === 'all') return STUDENT_DISCOUNTS_AU;
    return STUDENT_DISCOUNTS_AU.filter(d => d.category === selectedCategory);
  }, [selectedCategory]);

  const toggleDiscount = (id: string) => {
    setActivatedDiscounts(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const totalYearlySavings = useMemo(() => {
    return STUDENT_DISCOUNTS_AU
      .filter(d => activatedDiscounts.includes(d.id))
      .reduce((sum, d) => sum + d.estimatedYearlySavings, 0);
  }, [activatedDiscounts]);

  const monthlySavings = Math.round(totalYearlySavings / 12);

  return (
    <Card variant="glass" className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Tag className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Australian Student Discount & Subscription Optimizer</h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Activate your 15yo student concessions across public transport, Budget MVNO phone plans ($15-$25/month for 25-40GB), Apple tech, and music streaming!
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success" className="text-xs font-bold">
            ${totalYearlySavings.toLocaleString()} Saved / Year (${monthlySavings}/mo)
          </Badge>
        </div>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Discount categories">
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'bg-card border border-border hover:bg-muted text-foreground'
            }`}
          >
            {cat === 'all' ? '✨ All Deals' : cat}
          </button>
        ))}
      </div>

      {/* Discount Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDiscounts.map(item => {
          const isActivated = activatedDiscounts.includes(item.id);
          const Icon = CATEGORY_ICONS[item.category] || ShoppingBag;
          const linkObj = DISCOUNT_LINKS[item.linkKey];

          return (
            <div
              key={item.id}
              onClick={() => toggleDiscount(item.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer select-none space-y-2.5 ${
                isActivated
                  ? 'border-emerald-500/50 bg-emerald-500/5 shadow-xs'
                  : 'border-border bg-card/80 hover:border-primary/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${isActivated ? 'bg-emerald-500/20 text-emerald-500' : 'bg-muted text-muted-foreground'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className={`font-bold text-xs ${isActivated ? 'text-foreground' : 'text-foreground/80'}`}>
                      {item.title}
                    </h3>
                    <span className="text-[10px] text-muted-foreground font-medium">{item.provider}</span>
                  </div>
                </div>
                <div className="shrink-0 flex items-center gap-1.5">
                  <span className="font-mono font-bold text-xs text-emerald-600 dark:text-emerald-400">
                    +${item.estimatedYearlySavings}/yr
                  </span>
                  {isActivated ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </div>

              <div className="p-2 rounded-xl bg-background/60 border border-border text-[11px] space-y-1">
                <div className="font-semibold text-primary">{item.discount}</div>
                <div className="text-muted-foreground">{item.howToGet}</div>
              </div>

              {linkObj && (
                <div className="pt-1" onClick={e => e.stopPropagation()}>
                  <WebReferenceLink link={linkObj} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Summary Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-primary/10 to-transparent border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-emerald-500 shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-foreground block">
              You're saving ${totalYearlySavings.toLocaleString()} every year with {activatedDiscounts.length} active perks!
            </span>
            <span className="text-muted-foreground">
              Redirect this cash into your high-interest savings account (5.0%+) or your first car fund.
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
