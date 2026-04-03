import Input from './Input'
import Button from './Button'
import { Form } from 'react-router-dom'
import { CiSearch } from 'react-icons/ci'

export default function SearchForm() {
  return (
    <div className="search-container relative block w-full max-w-lg bg-white dark:bg-widget rounded-full">
      <Form
        className="search-form flex items-center w-full"
        action="/search"
      >
        <Input
          name="q"
          placeholder="Search Anime..."
          variant="outline"
          fullWidth
        />
        <Button type="submit" variant="icon" size="icon" className="bg-transparent dark:bg-transparent">
          <CiSearch className="size-6" />
        </Button>

      </Form>
    </div>
  )
}
