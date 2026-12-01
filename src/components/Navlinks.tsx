import NavLink from "./NavLink";
import { fetchCategories } from "@/lib/products";

const Navlinks = async () => {
  const categories = await fetchCategories();

  return (
    <nav aria-label="Product Categories">
      {/*
        Categories wrap onto extra centered rows instead of scrolling sideways,
        so narrow screens never get a horizontal scrollbar in the header.
      */}
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-1 gap-y-0.5 px-3 py-2.5 text-sm text-gray-600 sm:px-4 sm:py-3">
        {categories.map((category) => (
          <li key={category.id} className="shrink-0">
            <NavLink
              href={`/categories/${category.slug}`}
              icon={category.icon}
              label={category.nameBn}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navlinks;
