from django.shortcuts import render
from django.http import JsonResponse


def dashboard(request):
    return render(request, "dashboard.html")


def summary_api(request):
    return JsonResponse({
        "machines": 272,
        "passed": 12399,
        "failed": 232,
        "running": 1034,
        "uut_types": 67
    })


def production_by_hour(request):
    return JsonResponse({
        "hours": ["06:00","07:00", "08:00", "09:00", "10:00", "11:00"],
        "passed": [1829, 1887, 1557, 946, 90, 30],
        "failed": [30, 25, 37, 27, 72, 25],
        "running": [1, 44, 108, 100, 500, 350]
    })