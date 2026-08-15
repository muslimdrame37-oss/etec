import { Button } from "@/components/ui/button"


type Props = {
    category: string     // quoi afficher
    isActive: boolean    // suis-je le filtre sélectionné ?
    onSelect: () => void // que faire au clic (fourni par le parent)
}

const CategoryButton = ({ category, isActive, onSelect }: Props) => {
    return (
        <Button variant={isActive ? "default" : "outline"} onClick={onSelect}>
            {category}
        </Button>
    )
}

export default CategoryButton