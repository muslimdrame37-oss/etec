import { Button } from "@/components/ui/button"


type Props = {
    category: string
    isActive: boolean
    onSelect: () => void
}

const CategoryButton = ({ category, isActive, onSelect }: Props) => {
    return (
        <Button variant={isActive ? "default" : "outline"} onClick={onSelect}>
            {category}
        </Button>
    )
}

export default CategoryButton