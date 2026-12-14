'use client';

import ProductCard from '@/components/ProductCard';
import FeatureCard from '@/components/FeatureCard';
import ReviewCard, { type Review } from '@/components/ReviewCard';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';
import AddToCartButton from '@/components/ui/AddToCartButton';
import { useProducts } from '@/hooks/useProducts';
import styles from './page.module.css';

const reviews: Review[] = [
  {
    name: 'Maxn Raval',
    rating: 5,
    text: 'Healthy plants delivered in perfect condition. The packaging was excellent and the plant is thriving.',
  },
  {
    name: 'Venely K',
    rating: 4,
    text: 'Beautiful collection and quick delivery. My living room looks so much fresher now.',
  },
  {
    name: 'Lii Thakur',
    rating: 5,
    text: 'Great quality pots and plants. Customer support helped me choose the right plant for low light.',
  },
];

const FEATURED = [
  { id: '2', title: 'For Small Desks' },
  { id: '6', title: 'For a Fresh Corner' },
];
const BEST_PICK_ID = '4';

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 19 19 5M7 5h12v12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 12h15m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const { products, loading, error, retry } = useProducts();

  const byId = (id: string) => products.find((product) => product.id === id);
  const heroPlant = byId('1') ?? products[0];
  const bestPick = byId(BEST_PICK_ID);
  const heroImage =
    heroPlant?.id === '1' && heroPlant.image === '/images/plant-1.png'
      ? '/images/calathea.png'
      : heroPlant?.image ?? '/images/calathea.png';

  return (
    <main className={styles.page}>
      <section className={styles.heroShell} id="home" aria-labelledby="hero-heading">
        <div className={styles.heroTopline}>
          <span>THE ART OF LIVING GREEN</span>
          <span>THE BOTANICAL EDIT &nbsp; / &nbsp; 001</span>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.overline}>
              <span aria-hidden="true" className={styles.overlineDot} />
              A LITTLE MORE GREEN, EVERY DAY
            </p>

            <h1 id="hero-heading">
              Find your
              <br />
              <em>happy place</em>
              <span className={styles.period}>.</span>
            </h1>

            <p className={styles.lead}>
              Beautiful indoor plants for the places you call yours. Chosen with care,
              made to feel at home.
            </p>

            <div className={styles.heroActions}>
              <a className={styles.primaryLink} href="#top-selling">
                Explore the collection <ArrowIcon />
              </a>
              <a className={styles.textLink} href="#our-story">
                Our philosophy <ArrowIcon diagonal />
              </a>
            </div>

            <div className={styles.heroQuote}>
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              <div>
                <p>{reviews[0].text}</p>
                <div className={styles.quoteMeta}>
                  <span>{reviews[0].name}</span>
                  <span className={styles.stars} aria-label="5 out of 5 stars">★★★★★</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.heroArt}>
            <div className={styles.heroArch} aria-hidden="true" />
            <div className={styles.photoLabel}>OBJECTS OF EVERYDAY JOY &nbsp; / &nbsp; 001</div>
            <img
              className={styles.heroImage}
              src={heroImage}
              alt={heroPlant?.name ?? 'A leafy Calathea indoor plant'}
              width={840}
              height={980}
              fetchPriority="high"
            />

            {heroPlant && (
              <div className={styles.heroProduct}>
                <span className={styles.productEyebrow}>THE FEATURED PLANT</span>
                <div className={styles.heroProductRow}>
                  <h2>{heroPlant.name}</h2>
                  <AddToCartButton product={heroPlant} showLabel />
                </div>
              </div>
            )}

            <span className={styles.verticalType} aria-hidden="true">
              BRING THE OUTSIDE IN
            </span>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>GOOD THINGS GROW HERE</span>
          <a href="#our-story" className={styles.scrollLink}>
            <span className={styles.scrollLine} aria-hidden="true" />
            SCROLL TO EXPLORE
          </a>
        </div>
      </section>

      <div className={styles.ribbon} aria-label="Shop by space and lifestyle">
        <div><span>01</span> A greener everyday</div>
        <div><span>02</span> Thoughtful indoor living</div>
        <div><span>03</span> Your space, naturally</div>
      </div>

      <div className={styles.container}>
        <section className={styles.story} id="our-story" aria-labelledby="story-heading">
          <p className={styles.eyebrow}>A NOTE FROM THE GREENHOUSE &nbsp; / &nbsp; 01</p>
          <div className={styles.storyGrid}>
            <h2 id="story-heading">
              A home is a little
              <br />
              better <em>with green.</em>
            </h2>
            <div className={styles.storyAside}>
              <p>
                The right plant changes how a room feels. A little texture, a softer
                corner, something living to look after. Start with one that feels like you.
              </p>
              <a className={styles.underlinedLink} href="#top-selling">
                Find your plant <ArrowIcon diagonal />
              </a>
            </div>
          </div>
        </section>

        {loading ? (
          <div className={styles.feedback} role="status">
            <Spinner size="lg" label="Loading plants..." />
          </div>
        ) : error ? (
          <div className={styles.feedback} role="alert">
            <h2>We couldn’t load the plants.</h2>
            <p>{error}</p>
            <Button variant="outline" onClick={retry}>Try again</Button>
          </div>
        ) : products.length === 0 ? (
          <div className={styles.feedback} role="status">
            <h2>Our plant shelf is empty right now.</h2>
            <p>Check back soon for the next collection.</p>
          </div>
        ) : (
          <>
            <section className={styles.featuredSection} aria-labelledby="featured-heading">
              <div className={styles.sectionHeader}>
                <div>
                  <p className={styles.eyebrow}>HANDPICKED FOR YOU &nbsp; / &nbsp; 02</p>
                  <h2 id="featured-heading">Little spaces, <em>big life.</em></h2>
                </div>
                <span className={styles.sectionSideNote}>THE EDITOR’S SELECTION</span>
              </div>

              <div className={styles.featureStack}>
                {FEATURED.map(({ id, title }, index) => {
                  const product = byId(id);
                  if (!product) return null;

                  return (
                    <div className={styles.featureFrame} key={id}>
                      <div className={styles.featureNumber}>
                        <span>0{index + 1} / SELECTED</span>
                        <span>{title}</span>
                      </div>
                      <FeatureCard
                        product={product}
                        title={title}
                        reverse={index % 2 === 1}
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            <section className={styles.shopSection} id="top-selling" aria-labelledby="shop-heading">
              <div className={styles.sectionHeader}>
                <div>
                  <p className={styles.eyebrow}>EXPLORE THE COLLECTION &nbsp; / &nbsp; 03</p>
                  <h2 id="shop-heading">Bring some <em>green home.</em></h2>
                </div>
                <span className={styles.sectionSideNote}>
                  {String(products.length).padStart(2, '0')} PLANTS TO DISCOVER
                </span>
              </div>

              <div className={styles.productGrid}>
                {products.map((product) => (
                  <div className={styles.productFrame} key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </section>

            <aside className={styles.statement} aria-label="Our approach to indoor living">
              <div className={styles.statementTop}>
                <span>A THOUGHT TO KEEP</span>
                <span>↗</span>
              </div>
              <p>
                You don’t need a garden
                <br />
                to <em>grow something good.</em>
              </p>
              <span className={styles.statementBottom}>THE JOY OF INDOOR GREENERY</span>
            </aside>

            <section className={styles.reviewsSection} aria-labelledby="reviews-heading">
              <div className={styles.sectionHeader}>
                <div>
                  <p className={styles.eyebrow}>WORDS FROM OUR COMMUNITY &nbsp; / &nbsp; 04</p>
                  <h2 id="reviews-heading">Good words <em>grow here.</em></h2>
                </div>
                <span className={styles.sectionSideNote}>REAL STORIES, EVERYDAY SPACES</span>
              </div>
              <div className={styles.reviewGrid}>
                {reviews.map((review, index) => (
                  <div className={styles.reviewFrame} key={review.name}>
                    <span className={styles.reviewIndex}>0{index + 1} / REVIEW</span>
                    <ReviewCard {...review} />
                  </div>
                ))}
              </div>
            </section>

            {bestPick && (
              <section className={styles.bestSection} aria-labelledby="best-heading">
                <div className={styles.sectionHeader}>
                  <div>
                    <p className={styles.eyebrow}>ONE MORE FOR YOUR WISHLIST &nbsp; / &nbsp; 05</p>
                    <h2 id="best-heading">The <em>standout pick.</em></h2>
                  </div>
                  <span className={styles.sectionSideNote}>A SMALL SPACE FAVOURITE</span>
                </div>
                <div className={styles.bestFrame}>
                  <FeatureCard product={bestPick} title="Small Space Plant Solutions" />
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
