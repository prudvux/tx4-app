import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { Search } from '@/components/Search'
import { TestCard } from '@/components/TestCard'
import { AppLayout } from '@/layouts/AppLayout'
import { recentTests, userName } from './startScreenData'
import './StartScreen.css'

// The screens these actions lead to are not built yet.
const notBuiltYet = () => {}

export function StartScreen() {
  return (
    <AppLayout
      breadcrumb={[{ label: 'Home' }]}
      contentLabel="Start"
      onCreate={notBuiltYet}
    >
      <div className="start-screen layout-grid">
        <div className="start-screen__greeting">
          <h1 className="start-screen__title text-display-large">
            Hello {userName}
          </h1>
          <p className="start-screen__subtitle text-heading-h2">
            What would you like to test today
          </p>
        </div>

        <div className="start-screen__search">
          <Search
            className="start-screen__field"
            size="large"
            aria-label="Find a test"
            placeholder="Find a test program, test series, or select a recently used test."
          />
          <Button
            iconOnly
            severity="secondary"
            size="medium"
            icon={<Icon name="navigation/data-exchange" />}
            aria-label="Import"
            title="Import"
            onClick={notBuiltYet}
          />
        </div>

        <section className="start-screen__recent" aria-label="Recent tests">
          <Button
            className="start-screen__more"
            severity="tertiary"
            rightIcon={<Icon name="arrows/chevron-right" size="small" />}
            onClick={notBuiltYet}
          >
            View More
          </Button>
          <ul className="start-screen__cards">
            <li>
              <TestCard
                variant="add"
                title="Create New Test Series"
                description="Create a test series and run tests using an existing test program."
                headingLevel={2}
                onClick={notBuiltYet}
              />
            </li>
            {recentTests.map(({ id, ...test }) => (
              <li key={id}>
                <TestCard
                  {...test}
                  headingLevel={2}
                  // Only the tensile series has its screens so far.
                  onOpen={
                    id === 'series-261108'
                      ? () => (window.location.hash = '#/test-series/tensile')
                      : notBuiltYet
                  }
                  onMore={notBuiltYet}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AppLayout>
  )
}
