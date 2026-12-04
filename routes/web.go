package routes

import (
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	//"app/handlers/welcome"
	"app/handlers/landing"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", landing.Index).Name("home")

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
