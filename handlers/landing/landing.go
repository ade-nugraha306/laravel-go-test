package landing

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

type Feature struct {
	Title       string `json:"title"`
	Description string `json:"description"`
}

func Index(r *web.Request) *web.Response {
	return inertia.Render("Landing", inertia.Props{
		"hero": map[string]string{
			"title":    "Bangun produk lebih cepat",
			"subtitle": "Starter sederhana dengan Go, Inertia, dan DaisyUI.",
		},
		"features": []Feature{
			{"Cepat", "Backend Go dengan build dalam milidetik."},
			{"Modern", "Halaman React tanpa perlu membuat API."},
			{"Rapi", "Komponen DaisyUI siap pakai."},
		},
	})
}
